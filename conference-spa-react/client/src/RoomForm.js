import React, {useState, useEffect} from 'react';
import {useParams, useNavigate} from "react-router-dom";
import {rooms} from './api';
import './confirmDialog';

function RoomForm() {
	const navigate = useNavigate();
	const {roomId} = useParams();
	const [room, setRoom] = useState({
		name: '',
		capacity: 0
	});
	const loadRoom = async (roomId) => {
		if (roomId && roomId !== 'new') {
			const loaded = await rooms.get(roomId);
			if (loaded) {
				setRoom(loaded);
			}
		}
	}
	useEffect(() => {loadRoom(roomId);}, [roomId]);
	async function saveRoom() {
		const saved = roomId === 'new'
			? await rooms.create(room)
			: await rooms.update(roomId, room);
		if (saved) {
			navigate('/');
		}
	}
	async function deleteRoom() {
		if (roomId && roomId !== 'new'
			&& await document.getElementById('dialog')
				.confirmDialog('Are you sure you want to remove this room?')) {
			if (await rooms.remove(roomId)) {
				navigate('/');
			}
		}
	}
	function set(property, value) {
		const record = {...room};
		record[property] = value;
		setRoom(record);
	}
	return (
		<div className="form">
			<h1>Room</h1>
			<form onSubmit={saveRoom} onReset={() => navigate('/')}>
				<label>Name</label>
				<input type="text" value={room.name}
					onChange={event => set('name', event.target.value)}/>
				<label>Capacity</label>
				<input type="number" value={room.capacity}
					onChange={event => set('capacity', event.target.value)}/>
				<div className="buttons">
					<input type="submit" value="Save"/>
					{roomId && roomId !== 'new' && <input type="button" className="delete"
						value="Delete" onClick={deleteRoom}/>}
					<input type="reset" value="Cancel"/>
				</div>
			</form>
			<div id="dialog" className="modal-dialog"/>
		</div>		
	);
}

export default RoomForm;