# Aerodrome Voting Analytics Website - Complete Guide

## 🎯 Overview

A comprehensive analytics dashboard for Aerodrome voting data with valuable insights, visualizations, and search capabilities.

## 📁 Project Structure

```
Envio/
├── queries/
│   └── voting-insights.graphql    # Complete GraphQL query repository
├── website/
│   ├── index.html                 # Main HTML structure
│   ├── styles.css                 # Styling and themes
│   ├── api.js                     # GraphQL API client
│   ├── app.js                     # Application logic
│   ├── start.sh                   # Quick start script
│   └── README.md                  # Website documentation
└── WEBSITE_GUIDE.md               # This file
```

## 🚀 Quick Start

### 1. Ensure Envio Indexer is Running

```bash
# In the Envio project directory
pnpm dev
```

Verify Hasura is accessible at: `http://localhost:8080/console`

### 2. Start the Website

```bash
# Navigate to website directory
cd website

# Option 1: Use the start script
./start.sh

# Option 2: Use Python
python3 -m http.server 8000

# Option 3: Use PHP
php -S localhost:8000

# Option 4: Use Node.js
npx http-server -p 8000
```

### 3. Open in Browser

```
http://localhost:8000
```

## 📊 Features & Insights

### Dashboard Overview
- **Platform Statistics**: Total users, gauges, votes, and bribes
- **Top Gauges Chart**: Visual representation of most popular gauges
- **Recent Activity**: Latest voting transactions
- **Real-time Metrics**: Live data from your Envio indexer

### User Analytics
- **Top Voters**: Ranked by vote count or total weight
- **User Profiles**: Complete voting history and statistics
- **Voting Patterns**: Gauge preferences and activity timeline
- **Voting Power**: Distribution and trends

### Gauge Analytics
- **Top Gauges**: Ranked by total weight or voter count
- **Gauge Profiles**: Detailed statistics and voting trends
- **Voter Composition**: Who's voting for each gauge
- **Bribe Tracking**: Bribe deposits and claims per gauge

### Voting Trends
- **Time-based Analysis**: 24h, 7d, 30d, or all-time views
- **Activity Charts**: Voting volume over time
- **Direction Distribution**: Positive vs negative votes
- **Unique Voters**: Participation trends

### Bribe Analytics
- **Deposit Statistics**: Total bribe deposits
- **Claim Statistics**: Total bribe claims
- **Activity Timeline**: Bribe activity over time
- **Gauge-specific**: Bribe tracking per gauge

### Search & Discovery
- **User Search**: Find users by address
- **Gauge Search**: Find gauges by address
- **Transaction Search**: Find transactions by hash
- **Quick Navigation**: Direct links to profiles

## 🔍 Key Insights Provided

### For Users
1. **Voting Behavior**: How often and when users vote
2. **Gauge Preferences**: Which gauges users favor
3. **Voting Power**: Total weight and distribution
4. **Activity Patterns**: Voting frequency and trends
5. **Strategy Analysis**: Vote vs abstain patterns

### For Gauges
1. **Popularity Metrics**: Total weight and voter count
2. **Voting Trends**: How voting changes over time
3. **Voter Base**: Who's voting and their patterns
4. **Bribe Economics**: Deposit and claim activity
5. **Competition**: How gauges compare to each other

### For Platform
1. **Growth Metrics**: User and activity growth
2. **Participation Rates**: How many users are active
3. **Voting Distribution**: How votes are spread
4. **Bribe Activity**: Overall bribe economics
5. **Trends**: Historical patterns and predictions

## 📝 GraphQL Query Repository

All queries are available in `queries/voting-insights.graphql`:

### User Queries
- `GetUserProfile` - Complete user statistics
- `GetTopVoters` - Top voters by count
- `GetTopVotersByWeight` - Top voters by weight
- `GetUserVotingTimeline` - Historical voting data
- `SearchUsers` - User search functionality

### Gauge Queries
- `GetGaugeProfile` - Complete gauge statistics
- `GetTopGaugesByWeight` - Top gauges by weight
- `GetTopGaugesByVoters` - Top gauges by voter count
- `GetGaugeVotingTrends` - Historical gauge data
- `SearchGauges` - Gauge search functionality

### Transaction Queries
- `GetTransactionDetails` - All events in a transaction
- `GetUserRecentTransactions` - User's recent activity

### Bribe Queries
- `GetGaugeBribeStats` - Bribe statistics per gauge
- `GetTopGaugesByBribes` - Gauges with most bribes
- `GetBribeActivityOverTime` - Historical bribe data

### Dashboard Queries
- `GetDashboardOverview` - Platform summary
- `GetPlatformStats` - Overall statistics
- `GetVotingActivityOverTime` - Activity trends

## 🎨 Customization

### Changing Colors
Edit `styles.css` and modify CSS variables:

```css
:root {
    --primary-color: #6366f1;      /* Primary brand color */
    --secondary-color: #8b5cf6;    /* Secondary color */
    --bg-color: #0f172a;           /* Background */
    --surface-color: #1e293b;      /* Card background */
    --text-primary: #f1f5f9;       /* Primary text */
    --text-secondary: #cbd5e1;     /* Secondary text */
}
```

### Adding New Sections
1. Add HTML structure in `index.html`
2. Add styling in `styles.css`
3. Add logic in `app.js`
4. Add queries in `api.js`

### Modifying Queries
Edit queries in `api.js` or use the complete repository in `queries/voting-insights.graphql`

## 🔧 Configuration

### API Endpoint
Update in `api.js`:

```javascript
const API_CONFIG = {
    endpoint: 'http://localhost:8080/v1/graphql',
    adminSecret: 'testing'
};
```

### Chart Settings
Modify Chart.js options in `app.js` for each chart type.

## 📱 Mobile Support

The website is fully responsive and works on:
- Desktop browsers
- Tablets
- Mobile phones

## 🐛 Troubleshooting

### No Data Showing
1. ✅ Check Envio indexer is running (`pnpm dev`)
2. ✅ Verify Hasura is accessible (`http://localhost:8080/console`)
3. ✅ Check browser console for errors
4. ✅ Verify API endpoint in `api.js`
5. ✅ Check admin secret matches `.env` file

### CORS Errors
1. ✅ Use a local web server (not `file://`)
2. ✅ Check Hasura CORS settings
3. ✅ Verify endpoint URL is correct

### Charts Not Rendering
1. ✅ Check Chart.js CDN is loaded
2. ✅ Verify data format matches expected structure
3. ✅ Check browser console for errors

### Search Not Working
1. ✅ Verify GraphQL queries are correct
2. ✅ Check network tab for query responses
3. ✅ Ensure address format is correct (0x...)

## 🚀 Deployment

### Local Development
Use the provided start script or any local web server.

### Production Deployment
1. Update API endpoint to production Hasura URL
2. Configure CORS on Hasura for your domain
3. Deploy static files to:
   - GitHub Pages
   - Netlify
   - Vercel
   - Any static hosting service

### Environment Variables
For production, consider:
- Using environment variables for API endpoint
- Implementing authentication
- Adding rate limiting
- Setting up monitoring

## 📈 Future Enhancements

Potential additions:
- [ ] Real-time updates via GraphQL subscriptions
- [ ] Export data to CSV/JSON
- [ ] Advanced filtering and sorting
- [ ] User comparison tools
- [ ] Gauge comparison tools
- [ ] Voting strategy recommendations
- [ ] Bribe ROI calculations
- [ ] Historical predictions
- [ ] Mobile app version
- [ ] Dark/light theme toggle

## 📚 Resources

- **Envio Documentation**: https://docs.envio.dev
- **GraphQL Queries**: `queries/voting-insights.graphql`
- **Hasura Console**: `http://localhost:8080/console`
- **Chart.js Docs**: https://www.chartjs.org/docs/

## 💡 Usage Tips

1. **Start with Dashboard**: Get an overview of platform activity
2. **Explore Top Voters**: Understand voting patterns
3. **Analyze Gauges**: See which pools are most popular
4. **Track Trends**: Monitor activity over time
5. **Search Specifics**: Find users, gauges, or transactions
6. **Use Modals**: Click on addresses to see detailed profiles

## 🎯 Use Cases

### For Voters
- Track your voting history
- Analyze your voting patterns
- Compare with other voters
- Find profitable gauge opportunities

### For Analysts
- Platform growth metrics
- Voting behavior analysis
- Gauge popularity trends
- Bribe economics research

### For Developers
- API integration examples
- Query patterns reference
- Data structure understanding
- Custom dashboard building

## 📞 Support

For issues:
1. Check browser console for errors
2. Verify Envio indexer is running
3. Review GraphQL queries in Hasura Console
4. Check network tab for API responses

---

**Built with**: HTML, CSS, JavaScript, Chart.js, GraphQL, Envio HyperIndex

**Powered by**: Aerodrome Voting Data on Base Network

