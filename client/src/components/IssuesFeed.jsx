import { useState, useEffect } from "react";
import axios from "axios";
import "../pages/Dashboard.css";

const IssuesFeed = () => {
    const [issues, setIssues] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchIssues();
    }, []);

    const fetchIssues = async () => {
        try {
            axios.defaults.withCredentials = true;
            const { data } = await axios.get("/api/issues/all");
            if (data.success) {
                setIssues(data.issues);
            }
        } catch (error) {
            console.error("Error fetching issues", error);
        } finally {
            setLoading(false);
        }
    };

    const handleUpvote = async (id) => {
        try {
            axios.defaults.withCredentials = true;
            const { data } = await axios.post("/api/issues/upvote", { issueId: id });
            if (data.success) {
                setIssues(prev => prev.map(issue =>
                    issue._id === id ? { ...issue, upvotes: data.upvotes } : issue
                ));
            }
        } catch (error) {
            console.error("Upvote failed", error);
        }
    };

    if (loading) return <div className="loading-text-electric">Connecting to grid...</div>;

    if (issues.length === 0) return <div className="no-reports-electric">No issues reported yet.</div>;

    return (
        <div className="issues-grid-electric">
            {issues.map((issue) => (
                <div key={issue._id} className="issue-card-electric">
                    <div className="issue-card-header">
                        <span className={`urgency-tag-electric urgency-${issue.urgency?.toLowerCase()}`}>
                            {issue.urgency} Priority
                        </span>
                        <div className="issue-status-electric">{issue.status}</div>
                    </div>

                    {issue.imageUrl && (
                        <div className="issue-image-container-electric">
                            <img src={issue.imageUrl} alt={issue.title} />
                        </div>
                    )}

                    <div className="issue-card-body">
                        <h3 className="issue-title-electric">{issue.title}</h3>
                        <p className="issue-meta-electric">
                            {issue.type} • {new Date(issue.createdAt).toLocaleDateString()}
                        </p>
                        <p className="issue-desc-electric">{issue.description}</p>

                        <div className="issue-location-electric">
                            <i className="fa-solid fa-location-dot"></i> {issue.location?.address || "Location fixed"}
                        </div>

                        <div className="issue-card-footer">
                            <button className="upvote-btn-electric" onClick={() => handleUpvote(issue._id)}>
                                <i className="fa-solid fa-bolt"></i> {issue.upvotes?.length || 0} Supports
                            </button>
                            <span className="user-tag-electric">
                                <i className="fa-solid fa-user-pen"></i> {issue.userId?.name || "Anonymous"}
                            </span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default IssuesFeed;
