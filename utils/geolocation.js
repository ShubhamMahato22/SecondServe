// Geolocation utility functions

// Calculate distance between two coordinates using Haversine formula
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = 
    Math.sin(dLat/2) * Math.sin(dLat/2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
    Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  const distance = R * c; // Distance in kilometers
  
  return Math.round(distance * 1000); // Return in meters
};

// Calculate distance in different units
const calculateDistanceInUnits = (lat1, lon1, lat2, lon2, unit = 'm') => {
  const distanceInMeters = calculateDistance(lat1, lon1, lat2, lon2);
  
  switch (unit.toLowerCase()) {
    case 'km':
      return (distanceInMeters / 1000).toFixed(2);
    case 'mi':
      return (distanceInMeters / 1609.34).toFixed(2);
    case 'ft':
      return Math.round(distanceInMeters * 3.28084);
    default:
      return distanceInMeters;
  }
};

// Check if coordinates are within a specified radius
const isWithinRadius = (centerLat, centerLon, pointLat, pointLon, radiusInMeters) => {
  const distance = calculateDistance(centerLat, centerLon, pointLat, pointLon);
  return distance <= radiusInMeters;
};

// Get bounding box for a given center point and radius
const getBoundingBox = (centerLat, centerLon, radiusInMeters) => {
  const latDelta = (radiusInMeters / 111320); // 1 degree latitude ≈ 111.32 km
  const lonDelta = (radiusInMeters / (111320 * Math.cos(centerLat * Math.PI / 180)));
  
  return {
    minLat: centerLat - latDelta,
    maxLat: centerLat + latDelta,
    minLon: centerLon - lonDelta,
    maxLon: centerLon + lonDelta
  };
};

// Validate coordinates
const validateCoordinates = (lat, lon) => {
  if (typeof lat !== 'number' || typeof lon !== 'number') {
    return false;
  }
  
  if (lat < -90 || lat > 90) {
    return false;
  }
  
  if (lon < -180 || lon > 180) {
    return false;
  }
  
  return true;
};

// Parse coordinates from string (e.g., "40.7128,-74.0060")
const parseCoordinates = (coordinateString) => {
  try {
    const [lat, lon] = coordinateString.split(',').map(coord => parseFloat(coord.trim()));
    
    if (validateCoordinates(lat, lon)) {
      return { latitude: lat, longitude: lon };
    }
    
    return null;
  } catch (error) {
    return null;
  }
};

// Format coordinates for display
const formatCoordinates = (lat, lon, precision = 6) => {
  const latStr = lat.toFixed(precision);
  const lonStr = lon.toFixed(precision);
  
  const latDirection = lat >= 0 ? 'N' : 'S';
  const lonDirection = lon >= 0 ? 'E' : 'W';
  
  return `${Math.abs(lat)}°${latDirection}, ${Math.abs(lon)}°${lonDirection}`;
};

// Get user's current location using browser geolocation
const getCurrentLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject(new Error('Geolocation is not supported by this browser'));
      return;
    }
    
    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy
        });
      },
      (error) => {
        reject(error);
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 60000
      }
    );
  });
};

// Calculate area of a polygon (using shoelace formula)
const calculatePolygonArea = (coordinates) => {
  if (coordinates.length < 3) {
    return 0;
  }
  
  let area = 0;
  for (let i = 0; i < coordinates.length; i++) {
    const j = (i + 1) % coordinates.length;
    area += coordinates[i].longitude * coordinates[j].latitude;
    area -= coordinates[j].longitude * coordinates[i].latitude;
  }
  
  area = Math.abs(area) / 2;
  return area;
};

// Find the center point of multiple coordinates
const findCenterPoint = (coordinates) => {
  if (coordinates.length === 0) {
    return null;
  }
  
  if (coordinates.length === 1) {
    return coordinates[0];
  }
  
  let totalLat = 0;
  let totalLon = 0;
  
  coordinates.forEach(coord => {
    totalLat += coord.latitude;
    totalLon += coord.longitude;
  });
  
  return {
    latitude: totalLat / coordinates.length,
    longitude: totalLon / coordinates.length
  };
};

// Convert degrees to radians
const degreesToRadians = (degrees) => {
  return degrees * (Math.PI / 180);
};

// Convert radians to degrees
const radiansToDegrees = (radians) => {
  return radians * (180 / Math.PI);
};

// Calculate bearing between two points
const calculateBearing = (lat1, lon1, lat2, lon2) => {
  const dLon = degreesToRadians(lon2 - lon1);
  const lat1Rad = degreesToRadians(lat1);
  const lat2Rad = degreesToRadians(lat2);
  
  const y = Math.sin(dLon) * Math.cos(lat2Rad);
  const x = Math.cos(lat1Rad) * Math.sin(lat2Rad) - Math.sin(lat1Rad) * Math.cos(lat2Rad) * Math.cos(dLon);
  
  let bearing = radiansToDegrees(Math.atan2(y, x));
  
  // Normalize to 0-360
  bearing = (bearing + 360) % 360;
  
  return bearing;
};

module.exports = {
  calculateDistance,
  calculateDistanceInUnits,
  isWithinRadius,
  getBoundingBox,
  validateCoordinates,
  parseCoordinates,
  formatCoordinates,
  getCurrentLocation,
  calculatePolygonArea,
  findCenterPoint,
  degreesToRadians,
  radiansToDegrees,
  calculateBearing
};
