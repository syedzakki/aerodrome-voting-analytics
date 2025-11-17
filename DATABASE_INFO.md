# Database Information

## Database Type
**PostgreSQL 17.5**

Envio HyperIndex uses PostgreSQL as its underlying database to store all indexed data.

## Database Container

- **Container Name**: `generated-envio-postgres-1`
- **Image**: `postgres:17.5`
- **Port**: `5433` (mapped to container's internal port `5432`)
- **Volume**: `generated_db_data` (Docker volume for persistent storage)

## Connection Details

### Local Development
- **Host**: `localhost`
- **Port**: `5433`
- **Database**: `postgres` (default)
- **Username**: `postgres`
- **Password**: `testing` (default for development)

### Connection String
```
postgresql://postgres:testing@localhost:5433/postgres
```

## Data Storage Location

### Docker Volume
All data is stored in a Docker volume named `generated_db_data`. This volume persists data even when containers are stopped.

**Location on your system:**
- macOS/Linux: Managed by Docker Desktop
- You can inspect it with: `docker volume inspect generated_db_data`

### Tables Created

Based on your `schema.graphql`, the following tables are created:

1. **User** - Stores voter addresses and metadata
2. **Gauge** - Stores gauge addresses and total weights
3. **Pool** - Stores pool/pair information
4. **Vote** - Stores individual vote transactions
5. **GaugeAttachment** - Stores gauge attach/detach events
6. **Bribe** - Stores bribe deposits and claims
7. **VoteAggregate** - Stores aggregated vote statistics per user-gauge pair

Plus internal Envio tables for:
- Chain state tracking
- Event processing state
- Metadata

## Accessing the Database

### Option 1: Direct PostgreSQL Connection

```bash
# Using psql command line
docker exec -it generated-envio-postgres-1 psql -U postgres

# Or from your local machine (if you have psql installed)
psql -h localhost -p 5433 -U postgres -d postgres
# Password: testing
```

### Option 2: Using Database GUI Tools

Connect using any PostgreSQL client:
- **pgAdmin**
- **DBeaver**
- **TablePlus**
- **Postico** (macOS)
- **DataGrip**

**Connection settings:**
- Host: `localhost`
- Port: `5433`
- Database: `postgres`
- Username: `postgres`
- Password: `testing`

### Option 3: Via Hasura GraphQL

The easiest way to query data is through Hasura GraphQL API:
- **Endpoint**: `http://localhost:8080/v1/graphql`
- **Console**: `http://localhost:8080/console`
- **Admin Secret**: `testing`

## Data Persistence

### Backup Database

```bash
# Export database
docker exec generated-envio-postgres-1 pg_dump -U postgres postgres > backup.sql

# Or backup the entire volume
docker run --rm -v generated_db_data:/data -v $(pwd):/backup alpine tar czf /backup/db_backup.tar.gz /data
```

### Restore Database

```bash
# Restore from SQL dump
docker exec -i generated-envio-postgres-1 psql -U postgres postgres < backup.sql

# Or restore from volume backup
docker run --rm -v generated_db_data:/data -v $(pwd):/backup alpine tar xzf /backup/db_backup.tar.gz -C /
```

### Reset Database

```bash
# Stop containers
docker stop generated-envio-postgres-1 generated-graphql-engine-1

# Remove volume (WARNING: This deletes all data!)
docker volume rm generated_db_data

# Restart
pnpm dev
```

## Database Schema

The database schema is automatically generated from your `schema.graphql` file when you run `pnpm codegen`. The schema includes:

- All entity tables (User, Gauge, Pool, Vote, etc.)
- Indexes for performance
- Foreign key relationships
- Envio internal tables

## Querying Data

### Direct SQL Queries

```sql
-- Get total votes
SELECT COUNT(*) FROM "Vote";

-- Get top voters
SELECT user_id, COUNT(*) as vote_count 
FROM "Vote" 
GROUP BY user_id 
ORDER BY vote_count DESC 
LIMIT 10;

-- Get gauge statistics
SELECT 
    g.address,
    g."totalWeight",
    COUNT(v.id) as vote_count
FROM "Gauge" g
LEFT JOIN "Vote" v ON v.gauge_id = g.id
GROUP BY g.id, g.address, g."totalWeight"
ORDER BY g."totalWeight" DESC;
```

### GraphQL Queries (Recommended)

Use Hasura GraphQL API for easier querying:

```graphql
query {
  Vote_aggregate {
    aggregate {
      count
    }
  }
}
```

## Database Size

Check database size:

```bash
docker exec generated-envio-postgres-1 psql -U postgres -c "
SELECT 
    pg_size_pretty(pg_database_size('postgres')) as database_size;
"
```

Check table sizes:

```bash
docker exec generated-envio-postgres-1 psql -U postgres -c "
SELECT 
    schemaname,
    tablename,
    pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;
"
```

## Production Considerations

For production deployments:

1. **Change default password**: Update PostgreSQL password in production
2. **Use environment variables**: Set `DATABASE_URL` in `.env`
3. **Enable backups**: Set up regular database backups
4. **Monitor performance**: Use PostgreSQL monitoring tools
5. **Connection pooling**: Configure appropriate connection pool sizes
6. **Indexes**: Envio automatically creates indexes, but you may want additional ones

## Troubleshooting

### Database Connection Issues

```bash
# Check if container is running
docker ps | grep postgres

# Check logs
docker logs generated-envio-postgres-1

# Restart database
docker restart generated-envio-postgres-1
```

### Database Full

```bash
# Check disk usage
docker system df

# Clean up unused data
docker system prune -a --volumes
```

### Reset Everything

```bash
# Stop all containers
docker stop $(docker ps -q)

# Remove containers and volumes
docker-compose down -v

# Or manually
docker stop generated-envio-postgres-1 generated-graphql-engine-1
docker rm generated-envio-postgres-1 generated-graphql-engine-1
docker volume rm generated_db_data
```

## Useful Commands

```bash
# Connect to database
docker exec -it generated-envio-postgres-1 psql -U postgres

# List all tables
docker exec generated-envio-postgres-1 psql -U postgres -c "\dt"

# List all databases
docker exec generated-envio-postgres-1 psql -U postgres -c "\l"

# Check database size
docker exec generated-envio-postgres-1 psql -U postgres -c "SELECT pg_size_pretty(pg_database_size('postgres'));"

# View table structure
docker exec generated-envio-postgres-1 psql -U postgres -c "\d+ \"Vote\""

# Count records in a table
docker exec generated-envio-postgres-1 psql -U postgres -c "SELECT COUNT(*) FROM \"Vote\";"
```

