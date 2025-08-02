import http from 'k6/http';
import {sleep} from 'k6';

export const options = {
    scenarios: {
        constantLoad:{
            // this is a custom scenario name
            executor:'constant-arrival-rate',
            rate: 10000,   // 10,000 iterations (requests) per second
            timeUnit: '1s', // per second
            duration: '2m', // for 5 minutes
            preAllocatedVUs: 200, // Pre-allocate VUs to handle the load
            maxVUs: 200,   // Maximum number of VUs that can be allocated during the test
        },
    },
};

export default function() {
    http.get('http://localhost:3000/api/v1/products');
    sleep();
}

/**
 * PowerShell as Administrator
 * choco install k6 -y
 * k6 version
 * k6 run script.js
 */

// k6 run script.js