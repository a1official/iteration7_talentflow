import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserTie, faUser, faShuffle } from '@fortawesome/free-solid-svg-icons';
import { useUser } from '../../contexts/UserContext';
import './RoleSwitcher.css';

const RoleSwitcher = () => {
  const { user, switchRole } = useUser();

  if (!user) return null;

  const currentRole = user.role;
  const targetRole = currentRole === 'admin' ? 'candidate' : 'admin';
  const targetRoleLabel = targetRole === 'admin' ? 'Admin View' : 'Candidate View';
  const targetRoleIcon = targetRole === 'admin' ? faUserTie : faUser;

  const handleToggleRole = () => {
    switchRole(targetRole);
  };

  return (
    <button
      type="button"
      className={`role-switcher-button role-switcher-button--${currentRole}`}
      onClick={handleToggleRole}
      aria-label={`Switch to ${targetRoleLabel}`}
    >
      <FontAwesomeIcon icon={targetRoleIcon} aria-hidden="true" />
      <span>Switch to {targetRoleLabel}</span>
    </button>
  );
};

export default RoleSwitcher;
