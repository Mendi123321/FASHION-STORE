import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from './AuthContext';

const OrderContext = createContext();

export function useOrder() {
  return useContext(OrderContext);
}

export function OrderProvider({ children }) {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalSpent: 0,
    averageOrderValue: 0,
    recentOrders: []
  });

  // Fetch orders when user logs in
  useEffect(() => {
    if (user) {
      fetchUserOrders();
      fetchOrderStats();
    } else {
      setOrders([]);
      setStats({
        totalOrders: 0,
        totalSpent: 0,
        averageOrderValue: 0,
        recentOrders: []
      });
    }
  }, [user]);

  // Fetch all orders for the current user
  const fetchUserOrders = async () => {
    if (!user) return;
    
    try {
      setLoading(true);
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/api/orders/user/${user.id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (response.data.success) {
        setOrders(response.data.orders);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch order statistics
  const fetchOrderStats = async () => {
    if (!user) return;
    
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/api/orders/stats/${user.id}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (response.data.success) {
        setStats(response.data.stats);
      }
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  // Create a new order after successful payment
  const createOrder = async (orderData) => {
    if (!user) {
      throw new Error('User must be logged in to create an order');
    }

    try {
      setLoading(true);
      
      const orderPayload = {
        userId: user.id,
        items: orderData.items,
        total: orderData.total,
        shipping: orderData.shipping,
        paymentIntentId: orderData.paymentIntentId
      };

      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}/api/orders/create`,
        orderPayload,
        {
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (response.data.success) {
        // Refresh orders and stats
        await fetchUserOrders();
        await fetchOrderStats();
        
        return response.data.order;
      } else {
        throw new Error(response.data.message || 'Failed to create order');
      }
    } catch (error) {
      console.error('Error creating order:', error);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  // Get a single order by ID
  const getOrder = async (orderId) => {
    try {
      const response = await axios.get(
        `${process.env.REACT_APP_API_URL}/api/orders/${orderId}`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        }
      );

      if (response.data.success) {
        return response.data.order;
      }
    } catch (error) {
      console.error('Error fetching order:', error);
      throw error;
    }
  };

  const value = {
    orders,
    stats,
    loading,
    createOrder,
    getOrder,
    fetchUserOrders,
    fetchOrderStats
  };

  return (
    <OrderContext.Provider value={value}>
      {children}
    </OrderContext.Provider>
  );
}