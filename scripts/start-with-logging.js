#!/usr/bin/env node

/**
 * Startup wrapper with enhanced error logging
 * This script wraps the Next.js standalone server to catch and log any startup errors
 */

console.log('=== Next.js Startup Wrapper ===');
console.log('Node version:', process.version);
console.log('Platform:', process.platform);
console.log('Architecture:', process.arch);
console.log('');

// Log environment variables (without sensitive values)
console.log('Environment Variables:');
console.log('- NODE_ENV:', process.env.NODE_ENV || 'NOT SET');
console.log('- PORT:', process.env.PORT || 'NOT SET');
console.log('- HOSTNAME (before override):', process.env.HOSTNAME || 'NOT SET');
console.log('- NEXT_PUBLIC_APP_NAME:', process.env.NEXT_PUBLIC_APP_NAME || 'NOT SET');
console.log('- NEXT_PUBLIC_APP_VERSION:', process.env.NEXT_PUBLIC_APP_VERSION || 'NOT SET');
console.log('- RAILWAY_ENVIRONMENT:', process.env.RAILWAY_ENVIRONMENT || 'NOT SET');
console.log('');

// Validate critical environment variables
const errors = [];

if (!process.env.PORT) {
  errors.push('PORT environment variable is not set');
}

if (!process.env.NODE_ENV) {
  console.warn('WARNING: NODE_ENV is not set, defaulting to production');
  process.env.NODE_ENV = 'production';
}

if (errors.length > 0) {
  console.error('CRITICAL ERRORS:');
  errors.forEach((error) => console.error('  -', error));
  console.error('');
  console.error('The application may fail to start.');
  console.error('');
}

// Check if standalone server exists
const fs = require('fs');
const path = require('path');

// Next.js 15 standalone structure: .next/standalone/server.js (at project root in standalone)
// When deployed, the standalone folder becomes the app root
const possibleServerPaths = [
  path.join(__dirname, '..', 'server.js'), // Railway copies standalone to root
  path.join(__dirname, '..', '.next', 'standalone', 'server.js'), // Local build structure
];

let serverPath = null;
for (const possiblePath of possibleServerPaths) {
  console.log('Checking for standalone server at:', possiblePath);
  if (fs.existsSync(possiblePath)) {
    serverPath = possiblePath;
    console.log('✓ Standalone server found at:', serverPath);
    break;
  }
}

if (!serverPath) {
  console.error('ERROR: Standalone server not found!');
  console.error('Checked paths:');
  possibleServerPaths.forEach((p) => console.error('  -', p));
  console.error('');
  console.error('Make sure next.config.js has: output: "standalone"');
  console.error('Make sure the build completed successfully');
  process.exit(1);
}

console.log('');

// Force Next.js to listen on all interfaces (0.0.0.0)
// This is CRITICAL for Railway's health check to work
// Railway may set HOSTNAME to the container hostname, but we need 0.0.0.0
const originalHostname = process.env.HOSTNAME;
process.env.HOSTNAME = '0.0.0.0';

if (originalHostname && originalHostname !== '0.0.0.0') {
  console.log('⚠ HOSTNAME was set to:', originalHostname);
  console.log('✓ Overriding HOSTNAME to 0.0.0.0 for Railway health check compatibility');
} else {
  console.log('✓ HOSTNAME set to 0.0.0.0 (all network interfaces)');
}
console.log('');

// Set up global error handlers
process.on('uncaughtException', (error) => {
  console.error('');
  console.error('=== UNCAUGHT EXCEPTION ===');
  console.error('Error:', error.message);
  console.error('Stack:', error.stack);
  console.error('');
  process.exit(1);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('');
  console.error('=== UNHANDLED REJECTION ===');
  console.error('Reason:', reason);
  console.error('Promise:', promise);
  console.error('');
  process.exit(1);
});

// Start the Next.js server
console.log('Starting Next.js standalone server...');
console.log('Server will listen on: 0.0.0.0:' + (process.env.PORT || '3000'));
console.log('');

try {
  require(serverPath);
} catch (error) {
  console.error('');
  console.error('=== STARTUP ERROR ===');
  console.error('Failed to start Next.js server');
  console.error('Error:', error.message);
  console.error('Stack:', error.stack);
  console.error('');

  if (error.code === 'MODULE_NOT_FOUND') {
    console.error('This is a MODULE_NOT_FOUND error.');
    console.error('Missing module:', error.message);
    console.error('');
    console.error('Possible causes:');
    console.error('1. Dependency not installed in standalone build');
    console.error('2. Import path is incorrect');
    console.error('3. Module is a dev dependency but used in production');
  }

  process.exit(1);
}
