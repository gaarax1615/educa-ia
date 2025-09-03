// src/hooks/useNavigation.js
import { useNavigate } from 'react-router-dom';

export const useNavigation = () => {
  const navigate = useNavigate();

  const navigateToView = (type, id) => {
    navigate(`/dashboard/${type}/${id}`);
  };

  const navigateToEdit = (type, id) => {
    navigate(`/dashboard/${type}/${id}/editar`);
  };

  const navigateToNew = (type) => {
    navigate(`/dashboard/${type}/nuevo`);
  };

  const navigateToList = (type) => {
    navigate(`/dashboard/${type}`);
  };

  const navigateToDashboard = () => {
    navigate('/dashboard');
  };

  return {
    navigateToView,
    navigateToEdit,
    navigateToNew,
    navigateToList,
    navigateToDashboard
  };
};