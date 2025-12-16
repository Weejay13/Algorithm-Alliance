export const API_BASE_URL = 'http://localhost:8080/api';

export const fetchProjects = async () => {
    const response = await fetch(`${API_BASE_URL}/projects`);
    return response.json();
};

export const fetchRecentTransactions = async () => {
    const response = await fetch(`${API_BASE_URL}/mpesa/recent`);
    return response.json();
};

export const initiateMpesaPayment = async (paymentData) => {
    const response = await fetch(`${API_BASE_URL}/mpesa/initiate`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(paymentData),
    });
    if (!response.ok) {
        throw new Error('Payment initiation failed');
    }
    return response.json();
};
