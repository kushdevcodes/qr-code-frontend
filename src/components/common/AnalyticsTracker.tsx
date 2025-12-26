import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function AnalyticsTracker() {
  const location = useLocation();

  useEffect(() => {
    if (window._cf_beacon) {
      window._cf_beacon.push({
        type: 'pageview',
        url: location.pathname,
      });
    }
  }, [location]);

  return null;
}

export default AnalyticsTracker;