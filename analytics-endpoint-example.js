// Example Analytics Node.js/Express Backend
// Save this as server.js and run: npm install express cors body-parser && node server.js

/*
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Store analytics data
let analyticsData = [];

// Analytics endpoint
app.post('/api/analytics', (req, res) => {
    const { event, timestamp, totalPlays, totalVideosSeen, currentVideo } = req.body;
    
    const record = {
        event,
        timestamp,
        totalPlays,
        totalVideosSeen,
        currentVideo,
        ip: req.ip,
        userAgent: req.get('user-agent')
    };
    
    analyticsData.push(record);
    
    // Save to file
    fs.appendFileSync('analytics.json', JSON.stringify(record) + '\n');
    
    console.log('Analytics recorded:', record);
    res.json({ success: true, message: 'Analytics recorded' });
});

// Get analytics summary
app.get('/api/analytics/summary', (req, res) => {
    const summary = {
        totalSessions: analyticsData.length,
        totalPlays: analyticsData.reduce((sum, item) => sum + (item.totalPlays || 0), 0),
        totalVideosSeen: analyticsData.reduce((sum, item) => sum + (item.totalVideosSeen || 0), 0),
        averageViewsPerSession: analyticsData.length > 0 ? 
            analyticsData.reduce((sum, item) => sum + (item.totalPlays || 0), 0) / analyticsData.length : 0
    };
    res.json(summary);
});

app.listen(PORT, () => {
    console.log(`Analytics server running on http://localhost:${PORT}`);
});
*/

// Alternative: Simple Lambda function for AWS
/*
exports.handler = async (event) => {
    console.log('Analytics event:', event.body);
    
    // Connect to DynamoDB, RDS, or third-party analytics service
    // Example with AWS SDK:
    
    const AWS = require('aws-sdk');
    const dynamodb = new AWS.DynamoDB();
    
    const params = {
        TableName: 'AdPlayerAnalytics',
        Item: {
            sessionId: { S: Date.now().toString() },
            event: { S: JSON.parse(event.body).event },
            timestamp: { S: new Date().toISOString() }
        }
    };
    
    await dynamodb.putItem(params).promise();
    
    return {
        statusCode: 200,
        body: JSON.stringify({ success: true })
    };
};
*/

// Google Sheets Integration (Send analytics to Google Sheet)
/*
// Add this to your backend or use a tool like Zapier

async function sendToGoogleSheets(analyticsData) {
    const response = await fetch(
        'https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse',
        {
            method: 'POST',
            body: new URLSearchParams({
                'entry.FIELD_ID_1': analyticsData.event,
                'entry.FIELD_ID_2': analyticsData.totalPlays,
                'entry.FIELD_ID_3': analyticsData.timestamp
            })
        }
    );
}
*/
