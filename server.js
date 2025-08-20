const express = require('express');
const path = require('path');
const nodemailer = require('nodemailer');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rate limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Serve static files
app.use(express.static(path.join(__dirname, '.')));

// Email configuration
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// Routes
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'index.html'));
});

// Contact form endpoint
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;

        // Validation
        if (!name || !email || !subject || !message) {
            return res.status(400).json({ 
                success: false, 
                message: 'All fields are required' 
            });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({ 
                success: false, 
                message: 'Please provide a valid email address' 
            });
        }

        // Email options
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_TO || 'hello@illuminatedigital.com',
            subject: `New Contact Form Submission: ${subject}`,
            html: `
                <h2>New Contact Form Submission</h2>
                <p><strong>Name:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Subject:</strong> ${subject}</p>
                <p><strong>Message:</strong></p>
                <p>${message}</p>
                <hr>
                <p><small>Sent from Illuminate Digital Solutions website</small></p>
            `
        };

        // Send email
        await transporter.sendMail(mailOptions);

        // Send confirmation email to user
        const confirmationMail = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Thank you for contacting Illuminate Digital Solutions',
            html: `
                <h2>Thank you for reaching out!</h2>
                <p>Hi ${name},</p>
                <p>We've received your message about "${subject}" and will get back to you within 24 hours.</p>
                <p>In the meantime, feel free to check out our portfolio and services.</p>
                <p>Best regards,<br>The Illuminate Digital Solutions Team</p>
            `
        };

        await transporter.sendMail(confirmationMail);

        res.json({ 
            success: true, 
            message: 'Message sent successfully!' 
        });

    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to send message. Please try again.' 
        });
    }
});

// Newsletter subscription endpoint
app.post('/api/newsletter', async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ 
                success: false, 
                message: 'Email is required' 
            });
        }

        // Here you would typically save to database
        // For now, we'll just send a confirmation email
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: email,
            subject: 'Welcome to Illuminate Digital Solutions Newsletter',
            html: `
                <h2>Welcome to our newsletter!</h2>
                <p>Thank you for subscribing to Illuminate Digital Solutions newsletter.</p>
                <p>You'll receive the latest updates, tips, and insights on social media marketing.</p>
                <p>Best regards,<br>The Illuminate Digital Solutions Team</p>
            `
        };

        await transporter.sendMail(mailOptions);

        res.json({ 
            success: true, 
            message: 'Successfully subscribed to newsletter!' 
        });

    } catch (error) {
        console.error('Error subscribing to newsletter:', error);
        res.status(500).json({ 
            success: false, 
            message: 'Failed to subscribe. Please try again.' 
        });
    }
});

// Portfolio data endpoint
app.get('/api/portfolio', (req, res) => {
    const portfolio = [
        {
            id: 1,
            title: 'Fashion Brand Growth',
            category: 'instagram',
            description: '300% increase in engagement',
            image: 'https://via.placeholder.com/400x300/667eea/ffffff?text=Fashion+Brand',
            link: '#'
        },
        {
            id: 2,
            title: 'Restaurant Chain',
            category: 'facebook',
            description: '500% ROI on ad spend',
            image: 'https://via.placeholder.com/400x300/764ba2/ffffff?text=Restaurant',
            link: '#'
        },
        {
            id: 3,
            title: 'Tech Startup Launch',
            category: 'tiktok',
            description: '10K followers in 30 days',
            image: 'https://via.placeholder.com/400x300/8b5cf6/ffffff?text=Tech+Startup',
            link: '#'
        },
        {
            id: 4,
            title: 'Fitness Brand',
            category: 'instagram',
            description: '250% follower growth',
            image: 'https://via.placeholder.com/400x300/a855f7/ffffff?text=Fitness+Brand',
            link: '#'
        },
        {
            id: 5,
            title: 'E-commerce Store',
            category: 'facebook',
            description: '$50K in sales from ads',
            image: 'https://via.placeholder.com/400x300/c084fc/ffffff?text=E-commerce',
            link: '#'
        },
        {
            id: 6,
            title: 'Beauty Brand',
            category: 'tiktok',
            description: 'Viral campaign reach 2M',
            image: 'https://via.placeholder.com/400x300/d8b4fe/ffffff?text=Beauty+Brand',
            link: '#'
        }
    ];
    
    res.json(portfolio);
});

// Services data endpoint
app.get('/api/services', (req, res) => {
    const services = [
        {
            id: 1,
            title: 'Instagram Marketing',
            icon: 'fab fa-instagram',
            description: 'Strategic content creation, hashtag research, and engagement optimization to grow your Instagram presence.',
            features: ['Content Strategy', 'Influencer Partnerships', 'Story & Reel Creation']
        },
        {
            id: 2,
            title: 'Facebook Advertising',
            icon: 'fab fa-facebook',
            description: 'Targeted ad campaigns that reach your ideal audience and drive conversions with precision.',
            features: ['Ad Campaign Management', 'Audience Targeting', 'Conversion Optimization']
        },
        {
            id: 3,
            title: 'TikTok Marketing',
            icon: 'fab fa-tiktok',
            description: 'Viral content strategies and trend-based campaigns to maximize your TikTok growth.',
            features: ['Viral Content Creation', 'Trend Analysis', 'Creator Collaborations']
        },
        {
            id: 4,
            title: 'Content Strategy',
            icon: 'fas fa-chart-bar',
            description: 'Data-driven content strategies that align with your brand goals and audience preferences.',
            features: ['Content Calendar', 'Brand Voice Development', 'Performance Analytics']
        },
        {
            id: 5,
            title: 'Community Management',
            icon: 'fas fa-users',
            description: 'Build and nurture engaged communities around your brand with authentic interactions.',
            features: ['Engagement Strategy', 'Response Management', 'Brand Advocacy']
        },
        {
            id: 6,
            title: 'Social Media Audit',
            icon: 'fas fa-search',
            description: 'Comprehensive analysis of your current social media performance with actionable insights.',
            features: ['Performance Review', 'Competitor Analysis', 'Strategy Recommendations']
        }
    ];
    
    res.json(services);
});

// Analytics endpoint
app.post('/api/analytics', (req, res) => {
    const { page, action, data } = req.body;
    
    // Here you would typically save to analytics database
    console.log(`Analytics: ${action} on ${page}`, data);
    
    res.json({ success: true });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'healthy', 
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        success: false, 
        message: 'Something went wrong!' 
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ 
        success: false, 
        message: 'Endpoint not found' 
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log('Environment:', process.env.NODE_ENV || 'development');
});
