import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { useOrder } from '../contexts/OrderContext';
import './Dashboard.css';

function Dashboard() {
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const { orders, stats, loading, fetchUserOrders, fetchOrderStats } = useOrder();
  const navigate = useNavigate();

  const [showAllOrders, setShowAllOrders] = useState(false);

  // Fetch orders when component mounts
  useEffect(() => {
    if (user) {
      fetchUserOrders();
      fetchOrderStats();
    }
  }, [user]);

  // Handle logout
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return 'N/A';
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Get user initials for avatar
  const getInitials = (name) => {
    if (!name) return '?';
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Get recent orders (last 5)
  const recentOrders = orders.slice(0, 5);
  const displayOrders = showAllOrders ? orders : recentOrders;

  // Calculate total items saved (you can implement wishlist later)
  const totalSaved = 0; // Replace with actual wishlist count

  return (
    <main>
      <div className="dashboardContainer">
        <div className="dashboardHeader">
          <h1 className="dashboardTitle">MY ACCOUNT</h1>
          <button onClick={handleLogout} className="logoutBtn">
            Logout
          </button>
        </div>

        <div className="profileCard">
          <div className="avatar" style={{ backgroundColor: '#6c63ff' }}>
            {getInitials(user?.name)}
          </div>

          <div className="profileInfo">
            <h2>Welcome back, {user?.name || 'Guest'}!</h2>
            <p className="profileEmail"> {user?.email || 'No email provided'}</p>
            <p className="profileMember">
               Member since: {formatDate(user?.createdAt)}
            </p>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="statsGrid">
          <div className="statCard">
            <div className="statNumber">{stats.totalOrders || 0}</div>
            <div className="statLabel">Total Orders</div>
            <div className="statIcon"></div>
          </div>

          <div className="statCard">
            <div className="statNumber">${stats.totalSpent?.toFixed(2) || '0.00'}</div>
            <div className="statLabel">Total Spent</div>
            <div className="statIcon"></div>
          </div>

          <div className="statCard">
            <div className="statNumber">{cartItems?.length || 0}</div>
            <div className="statLabel">Items in Cart</div>
            <div className="statIcon"></div>
          </div>

          <div className="statCard">
            <div className="statNumber">{totalSaved}</div>
            <div className="statLabel">Items Saved</div>
            <div className="statIcon"></div>
          </div>
        </div>

        {/* Recent Orders */}
        <div className="section">
          <div className="sectionHeader">
            <h3>{showAllOrders ? 'ALL ORDERS' : 'RECENT ORDERS'}</h3>
            <div className="sectionActions">
              {orders.length > 5 && (
                <button 
                  className="viewAllBtn"
                  onClick={() => setShowAllOrders(!showAllOrders)}
                >
                  {showAllOrders ? 'Show Less' : 'View All'}
                </button>
              )}
            </div>
          </div>
          
          {loading ? (
            <div className="loadingState">
              <div className="spinner"></div>
              <p>Loading your orders...</p>
            </div>
          ) : orders.length === 0 ? (
            <div className="emptyState">
              <div className="emptyIcon"></div>
              <p className="emptyText">No orders yet.</p>
              <p className="emptySubtext">Start shopping to see your orders here!</p>
              <button 
                className="shopNowBtn"
                onClick={() => navigate('/products')}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="ordersList">
              {displayOrders.map((order) => (
                <div key={order.id} className="orderCard">
                  <div className="orderHeader">
                    <div className="orderInfo">
                      <span className="orderId">Order #{order.id}</span>
                      <span className="orderDate">{formatDate(order.createdAt)}</span>
                    </div>
                    <div className="orderStatus">
                      <span className="statusBadge completed">✅ Completed</span>
                      <span className="orderTotal">${order.total.toFixed(2)}</span>
                    </div>
                  </div>
                  
                  <div className="orderItems">
                    {order.items.map((item, index) => (
                      <div key={index} className="orderItem">
                        <span>{item.name}</span>
                        <span>x{item.quantity}</span>
                        <span>${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="orderFooter">
                    <span>Shipping to: {order.shipping?.address}, {order.shipping?.city}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Actions */}
        <div className="quickActions">
          <h3>QUICK ACTIONS</h3>
          <div className="actionsGrid">
            <button 
              className="actionBtn"
              onClick={() => navigate('/products')}
            >
              
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Dashboard;