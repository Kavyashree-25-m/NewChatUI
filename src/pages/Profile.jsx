import { Link } from "react-router-dom";
import Button from "../components/Button";
import { getCurrentUser } from "../services/authService";
import { getInvitations } from "../services/invitationService";

export default function Profile() {
  const user = getCurrentUser();
  const invitations = getInvitations();

  return (
    <main className="page">
      <div className="container">
        <div className="page-heading">
          <div>
            <span className="eyebrow">Workspace</span>
            <h1>Profile & invitations</h1>
          </div>

          <Link to="/invite">
            <Button>Invite member</Button>
          </Link>
        </div>

        <div className="profile-grid">
          <section className="card profile-card">
            <div className="profile-avatar">
              {user?.name?.charAt(0).toUpperCase() || "U"}
            </div>
            <h2>{user?.name || "User"}</h2>
            <p>{user?.designation || "Participant"}</p>
            <p>{user?.email}</p>
            <p>{user?.company}</p>
          </section>

          <section className="card invitation-card">
            <h2>Invited members</h2>
            <div className="invitation-list">
              {invitations.map((item) => (
                <div key={item.id} className="invitation-row">
                  <div>
                    <strong>{item.name}</strong>
                    <span>{item.email}</span>
                  </div>
                  <span className="status-badge">{item.status}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
