import React from 'react'
import { useSelector } from 'react-redux'
import { Navigate } from 'react-router-dom'

const PublicRoute = ({ children }) => {
  const authUser = useSelector(state => state.auth.user);
  const isLoading = useSelector(state => state.auth.loading);
  if (isLoading) return null;
  if (authUser) return <Navigate to="/" replace />;
  return children;
};

export default PublicRoute
