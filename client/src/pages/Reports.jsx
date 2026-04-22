import IssuesFeed from '../components/IssuesFeed';
import { Link } from 'react-router-dom';
import './Dashboard.css'; // Reusing some base styles for consistent layout

const Reports = () => {
    return (
        <div className="dashboard-body" style={{ alignItems: 'flex-start', padding: '40px 20px' }}>
            <div className="electric-box" style={{ maxWidth: '800px' }}>
                {/* User Profile Icon */}
                <div className="profile-icon">
                    <i className="fa-solid fa-user"></i>
                </div>

                <div className="title-electric">📉 Recent Civic Reports</div>

                <div style={{ marginTop: '20px' }}>
                    <IssuesFeed />
                </div>

                {/* Back to Home Button */}
                <Link to="/dashboard" className="recent-reports-btn" style={{ left: '0', right: 'auto', bottom: '-60px', borderColor: '#00eaff', color: '#00eaff' }}>
                    <i className="fa-solid fa-arrow-left"></i> Back to Report
                </Link>
            </div>
        </div>
    );
};

export default Reports;
