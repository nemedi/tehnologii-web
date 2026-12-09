const BASE = '/models';
const JSON_HEADERS = {'Content-Type': 'application/json'};

// Returns the parsed JSON body, or null if the request did not succeed.
async function read(path) {
	const response = await fetch(`${BASE}/${path}`);
	return response.status === 200 ? await response.json() : null;
}

// Each of these resolves to true when the server answered with the expected status.
async function send(path, method, expectedStatus, body) {
	const options = {method};
	if (body !== undefined) {
		options.headers = JSON_HEADERS;
		options.body = JSON.stringify(body);
	}
	const response = await fetch(`${BASE}/${path}`, options);
	return response.status === expectedStatus;
}

function resource(name) {
	return {
		list: (query = '') => read(`${name}${query}`),
		get: (id) => read(`${name}/${id}`),
		create: (record) => send(name, 'POST', 201, record),
		update: (id, record) => send(`${name}/${id}`, 'PATCH', 204, record),
		remove: (id) => send(`${name}/${id}`, 'DELETE', 204)
	};
}

export const rooms = resource('rooms');
export const speakers = resource('speakers');
export const sessions = resource('sessions');

export const getSessionsByRoom = (roomId) => sessions.list(`?roomId=${roomId}`);
