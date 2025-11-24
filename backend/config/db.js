// ============================================================================
// DB.JS - MongoDB Database Connection Configuration
// ============================================================================
// 
// Author: Dennis Mmachoene Ramara
// Organization: LearnWithDennis
// Version: 1.0.0
// Last Modified: October 10, 2025
// 
// Description:
// ------------
// This module manages the MongoDB database connection for the Universal 
// Songwriter API. It implements a robust connection strategy with automatic 
// retry logic, connection pooling, and comprehensive event handling to ensure 
// reliable database connectivity in both development and production environments.
//
// Key Features:
// -------------
// - Automatic retry mechanism with configurable attempts
// - Connection pooling for optimal performance
// - Comprehensive connection event monitoring
// - Graceful error handling and logging
// - Configurable timeout settings
// - Automatic reconnection on disconnection
// - Production-ready connection management
//
// Dependencies:
// -------------
// - mongoose: MongoDB ODM (Object Data Modeling) library
// - logger: Custom Winston-based logging utility
//
// Environment Variables Required:
// --------------------------------
// - MONGO_URI: MongoDB connection string
//   Format: mongodb://[username:password@]host[:port]/database
//   Example: mongodb://localhost:27017/songwriter
//   Example (Atlas): mongodb+srv://user:pass@cluster.mongodb.net/dbname
//
// Connection Options:
// -------------------
// - maxPoolSize: Maximum number of socket connections (default: 10)
// - serverSelectionTimeoutMS: Timeout for server selection (default: 5000ms)
// - socketTimeoutMS: Timeout for socket operations (default: 45000ms)
//
// Retry Configuration:
// --------------------
// - Default retry attempts: 5
// - Retry delay: 5 seconds between attempts
// - Exponential backoff: Not implemented (linear retry)
//
// Connection Events Monitored:
// ----------------------------
// - error: Database connection errors during operation
// - disconnected: Connection lost to database
// - reconnected: Successfully reconnected to database
// - connected: Initial successful connection (implicit)
//
// Usage:
// ------
// const connectDB = require('./config/db');
// 
// // Connect with default retries (5 attempts)
// await connectDB();
// 
// // Connect with custom retry count
// await connectDB(10);
//
// Error Handling:
// ---------------
// - Logs each connection attempt
// - Automatically retries on failure
// - Exits process if all attempts fail (process.exit(1))
// - Logs all connection events for monitoring
//
// Best Practices:
// ---------------
// 1. Always use environment variables for connection strings
// 2. Never commit credentials to version control
// 3. Use connection pooling in production environments
// 4. Monitor connection events for troubleshooting
// 5. Implement proper error handling in calling code
//
// Performance Considerations:
// ---------------------------
// - Connection pooling reduces overhead of creating new connections
// - Timeout settings prevent hanging operations
// - Automatic reconnection ensures high availability
// - Pool size should be tuned based on application load
//
// Security Considerations:
// ------------------------
// - Store MONGO_URI in environment variables only
// - Use TLS/SSL for production connections
// - Implement IP whitelisting on MongoDB server
// - Use strong authentication credentials
// - Regularly rotate database credentials
//
// Troubleshooting:
// ----------------
// Common Issues:
// 1. Connection timeout: Check network connectivity and firewall rules
// 2. Authentication failure: Verify credentials and database permissions
// 3. Server not found: Confirm MongoDB server is running and accessible
// 4. Pool exhaustion: Increase maxPoolSize or optimize queries
//
// Monitoring:
// -----------
// Key metrics to monitor:
// - Connection establishment time
// - Retry frequency
// - Disconnection events
// - Pool utilization
// - Query performance
//
// ============================================================================

const mongoose = require('mongoose');
const { logger } = require('../utils/logger');

// ============================================================================
// DATABASE CONNECTION FUNCTION
// ============================================================================

/**
 * Establishes connection to MongoDB database with automatic retry logic
 * 
 * This function attempts to connect to MongoDB using the connection string
 * specified in the MONGO_URI environment variable. If the connection fails,
 * it will automatically retry up to the specified number of times with a
 * 5-second delay between attempts.
 * 
 * @async
 * @function connectDB
 * @param {number} [retries=5] - Maximum number of connection attempts
 * @returns {Promise<void>} Resolves when connection is successful
 * @throws {Error} Exits process if all connection attempts fail
 * 
 * @example
 * // Connect with default retry attempts (5)
 * await connectDB();
 * 
 * @example
 * // Connect with custom retry count
 * await connectDB(10);
 * 
 * Connection Flow:
 * 1. Attempt to connect using mongoose.connect()
 * 2. If successful, register event handlers and return
 * 3. If failed, wait 5 seconds and retry
 * 4. If all retries exhausted, log error and exit process
 * 
 * Event Handlers:
 * - error: Logs any runtime connection errors
 * - disconnected: Logs disconnection and triggers auto-reconnect
 * - reconnected: Logs successful reconnection
 */
const connectDB = async (retries = 5) => {
  
  // ==========================================================================
  // CONNECTION OPTIONS CONFIGURATION
  // ==========================================================================
  // These options optimize MongoDB connection behavior for production use
  // ==========================================================================
  
  const options = {
    /**
     * maxPoolSize: Maximum number of socket connections in the connection pool
     * 
     * Purpose: Reuses existing connections rather than creating new ones
     * Default: 10 connections
     * Consideration: Increase for high-traffic applications
     * 
     * Benefits:
     * - Reduces connection overhead
     * - Improves performance under load
     * - Prevents connection exhaustion
     */
    maxPoolSize: 10,
    
    /**
     * serverSelectionTimeoutMS: Time to wait for server selection
     * 
     * Purpose: Prevents hanging when MongoDB server is unreachable
     * Default: 5000ms (5 seconds)
     * 
     * When it matters:
     * - Initial connection attempts
     * - Replica set elections
     * - Network latency issues
     */
    serverSelectionTimeoutMS: 5000,
    
    /**
     * socketTimeoutMS: Time to wait for socket operations
     * 
     * Purpose: Timeout for individual socket operations (queries, writes)
     * Default: 45000ms (45 seconds)
     * 
     * Prevents:
     * - Hanging operations
     * - Resource exhaustion
     * - Unresponsive queries blocking the application
     */
    socketTimeoutMS: 45000,
  };

  // ==========================================================================
  // CONNECTION RETRY LOOP
  // ==========================================================================
  // Attempts connection multiple times with delay between attempts
  // ==========================================================================
  
  for (let i = 0; i < retries; i++) {
    try {
      
      // ------------------------------------------------------------------------
      // ATTEMPT DATABASE CONNECTION
      // ------------------------------------------------------------------------
      // Connect to MongoDB using Mongoose ODM with configured options
      // ------------------------------------------------------------------------
      
      await mongoose.connect(process.env.MONGO_URI, options);
      
      logger.info('✅ MongoDB Connected Successfully');

      // ------------------------------------------------------------------------
      // CONNECTION EVENT HANDLERS
      // ------------------------------------------------------------------------
      // Register handlers for various connection lifecycle events
      // These handlers only run after initial successful connection
      // ------------------------------------------------------------------------
      
      /**
       * Error Event Handler
       * 
       * Triggered when: Database errors occur during operation
       * Examples: Network issues, authentication problems, query errors
       * Action: Logs error for debugging and monitoring
       */
      mongoose.connection.on('error', (err) => {
        logger.error('MongoDB connection error:', err);
      });

      /**
       * Disconnected Event Handler
       * 
       * Triggered when: Connection to MongoDB is lost
       * Causes: Network failure, database restart, timeout
       * Action: Logs warning; Mongoose auto-reconnects by default
       */
      mongoose.connection.on('disconnected', () => {
        logger.warn('MongoDB disconnected. Attempting to reconnect...');
      });

      /**
       * Reconnected Event Handler
       * 
       * Triggered when: Successfully reconnected after disconnection
       * Action: Logs successful reconnection for monitoring
       * Note: Application continues operating normally after reconnection
       */
      mongoose.connection.on('reconnected', () => {
        logger.info('MongoDB reconnected');
      });

      // ------------------------------------------------------------------------
      // SUCCESSFUL CONNECTION - EXIT RETRY LOOP
      // ------------------------------------------------------------------------
      // Connection successful, no need to retry
      // ------------------------------------------------------------------------
      
      return;
      
    } catch (error) {
      
      // ------------------------------------------------------------------------
      // CONNECTION FAILED - RETRY LOGIC
      // ------------------------------------------------------------------------
      
      logger.error(`❌ MongoDB Connection Attempt ${i + 1} Failed:`, error.message);
      
      /**
       * Retry Decision Logic
       * 
       * If not last attempt: Wait 5 seconds and retry
       * If last attempt: Log final failure and exit process
       */
      if (i < retries - 1) {
        // More attempts remaining
        logger.info(`Retrying in 5 seconds... (${retries - i - 1} attempts remaining)`);
        
        // Wait 5 seconds before next attempt
        await new Promise(resolve => setTimeout(resolve, 5000));
        
      } else {
        // All retry attempts exhausted
        logger.error('❌ All MongoDB connection attempts failed');
        
        /**
         * Exit Process on Fatal Connection Failure
         * 
         * Rationale: Application cannot function without database
         * Exit code 1: Indicates abnormal termination
         * 
         * Alternative approaches:
         * - Throw error and let caller handle
         * - Implement exponential backoff
         * - Send alerts to monitoring system
         * - Enter degraded mode with limited functionality
         */
        process.exit(1);
      }
    }
  }
};

// ============================================================================
// MODULE EXPORTS
// ============================================================================
// Export the connection function for use in server initialization
// ============================================================================

module.exports = connectDB;

// ============================================================================
// USAGE NOTES
// ============================================================================
//
// Typical usage in server.js:
// 
// const connectDB = require('./config/db');
// 
// // Initialize database connection
// connectDB();
//
// // Or with custom retries
// connectDB(10);
//
// Connection String Examples:
// 
// Local MongoDB:
// MONGO_URI=mongodb://localhost:27017/songwriter
//
// MongoDB Atlas:
// MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/songwriter
//
// With Authentication:
// MONGO_URI=mongodb://username:password@host:port/database?authSource=admin
//
// Replica Set:
// MONGO_URI=mongodb://host1:port1,host2:port2/database?replicaSet=rs0
//
// ============================================================================
// END OF FILE
// ============================================================================