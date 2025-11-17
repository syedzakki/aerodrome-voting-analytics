# Aerodrome Voting Analytics Website

A comprehensive analytics dashboard for Aerodrome voting data, powered by Envio HyperIndex and GraphQL.

## Features

### 📊 Dashboard Overview
- Platform statistics (total users, gauges, votes, bribes)
- Top gauges visualization
- Recent voting activity
- Real-time metrics

### 👥 User Analytics
- Top voters by vote count
- Top voters by total weight
- Most active voters
- User profile pages with detailed statistics
- Voting history and gauge breakdown

### 📈 Gauge Analytics
- Top gauges by total weight
- Top gauges by voter count
- Gauge profile pages
- Voting trends per gauge
- Bribe tracking per gauge

### 📉 Voting Trends
- Voting activity over time (24h, 7d, 30d, all time)
- Vote direction distribution
- Unique voters over time
- Historical voting patterns

### 💰 Bribe Analytics
- Total deposits and claims
- Bribe activity over time
- Recent bribe transactions
- Gauge-specific bribe tracking

### 🔍 Search & Discovery
- Search users by address
- Search gauges by address
- Search transactions by hash
- Quick access to profiles

## Setup

### Prerequisites
- Envio indexer running with Hasura GraphQL endpoint
- Modern web browser with JavaScript enabled

### Configuration

1. **Update API endpoint** in `api.js`:
```javascript
const API_CONFIG = {
    endpoint: 'http://localhost:8080/v1/graphql',  // Your Hasura endpoint
    adminSecret: 'testing'  // Your Hasura admin secret
};
```

2. **Start a local web server** (required for CORS):

```bash
# Using Python 3
python3 -m http.server 8000

# Using Node.js (http-server)
npx http-server -p 8000

# Using PHP
php -S localhost:8000
```

3. **Open in browser**:
```
http://localhost:8000
```

## File Structure

```
website/
├── index.html          # Main HTML structure
├── styles.css          # Styling and themes
├── api.js              # GraphQL API client and queries
├── app.js              # Main application logic
└── README.md           # This file
```

## GraphQL Queries

All queries are defined in:
- `api.js` - Query strings and execution functions
- `queries/voting-insights.graphql` - Complete query repository

### Key Queries

1. **Dashboard Overview**
   - Platform statistics
   - Recent votes
   - Top gauges

2. **User Queries**
   - User profile with complete stats
   - Top voters (by count/weight)
   - User search

3. **Gauge Queries**
   - Gauge profile with statistics
   - Top gauges
   - Gauge search

4. **Transaction Queries**
   - Transaction details
   - All events in a transaction

5. **Bribe Queries**
   - Bribe statistics
   - Recent bribes
   - Gauge-specific bribes

## Customization

### Styling
Edit `styles.css` to customize:
- Color scheme (CSS variables in `:root`)
- Layout and spacing
- Component styles

### Adding New Features
1. Add GraphQL queries to `api.js`
2. Add UI components to `index.html`
3. Add logic to `app.js`
4. Style in `styles.css`

## Insights Provided

### User Insights
- Voting patterns and frequency
- Gauge preferences
- Voting power distribution
- Activity timeline

### Gauge Insights
- Popularity metrics
- Voting trends
- Bribe activity
- Voter composition

### Platform Insights
- Overall voting activity
- Growth trends
- Participation rates
- Bribe economics

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Troubleshooting

### CORS Issues
If you see CORS errors, ensure:
1. You're using a local web server (not `file://`)
2. Hasura CORS settings allow your origin
3. API endpoint is correct

### No Data Showing
1. Check that Envio indexer is running
2. Verify Hasura endpoint is accessible
3. Check browser console for errors
4. Verify admin secret is correct

### Charts Not Rendering
1. Ensure Chart.js is loaded (CDN)
2. Check browser console for errors
3. Verify data format matches expected structure

## Future Enhancements

- [ ] Export data to CSV/JSON
- [ ] Advanced filtering options
- [ ] Real-time updates via subscriptions
- [ ] User comparison tools
- [ ] Gauge comparison tools
- [ ] Historical data analysis
- [ ] Voting strategy insights
- [ ] Bribe ROI calculations
- [ ] Mobile app version

## License

MIT License - Feel free to use and modify for your needs.

## Support

For issues or questions:
1. Check Envio documentation: https://docs.envio.dev
2. Review GraphQL query examples in `queries/voting-insights.graphql`
3. Check browser console for detailed error messages

