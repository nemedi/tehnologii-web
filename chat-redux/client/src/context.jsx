import React, {createContext, useRef} from 'react';
import {useDispatch} from 'react-redux';
import {ENDPOINT, JOIN, EXIT, CHAT} from './constants';
import {receive} from './actions'
const WebSocketContext = createContext(null);
export {WebSocketContext};
export default function({children}) {
	const userRef = useRef();
	const socketRef = useRef();
	const dispatch = useDispatch();
	if (!socketRef.current) {
		const socket = socketRef.current = new WebSocket(ENDPOINT);
		socket.binaryType = 'blob';
		socket.onmessage = event => {
			if (event.data instanceof Blob) {
				const reader = new FileReader();
				reader.onload = () => {
					dispatch(receive(JSON.parse(reader.result)));
				};
				reader.readAsText(event.data);
			} else {
				dispatch(receive(JSON.parse(event.data)));
			}
		};
	}
	function setUser(name) {
		const request = name
			? {type: JOIN, user: name}
			: {type: EXIT, user: userRef.current};
		socketRef.current.send(JSON.stringify(request));
		userRef.current = name;
	}
	function sendMessage(text) {
		const message = {type: CHAT, from: userRef.current, text};
		socketRef.current.send(JSON.stringify(message));
	}
	return (
		<WebSocketContext.Provider value={{setUser, sendMessage}}>
			{children}
		</WebSocketContext.Provider>
	);
};