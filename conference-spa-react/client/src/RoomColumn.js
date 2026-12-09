import React, {useEffect} from 'react';
import {useDispatch, useStoreState} from './store';
import {getSessionsByRoom} from './api';
import SessionRow from './SessionRow';

function RoomColumn(properties) {
	const dispatch = useDispatch();
	const sessions = useStoreState().sessionsByRoom[properties.room.id] || [];
	const style = {
		width: `${properties.width}%`,
	};
	const loadSessions = async (roomId) => {
		const loaded = await getSessionsByRoom(roomId);
		if (loaded) {
			dispatch({type: 'sessions/loaded', roomId, sessions: loaded});
		}
	};
	useEffect(() => {loadSessions(properties.room.id);}, [properties.room.id]); // eslint-disable-line react-hooks/exhaustive-deps
	return (
		<div className={`column background${properties.index % 4 + 1}`} style={style}>
			<p className="column-title">
				<a href={`#/rooms/${properties.room.id}`}>{properties.room.name}</a>
				<a href={`#/sessions/new?roomId=${properties.room.id}`} className="add" title="Add session" aria-label="Add session">+</a>
			</p>
			<div className="cards">
				{
					sessions.map((session, index) => <SessionRow session={session} index={properties.index} key={index}/>)
				}
			</div>
		</div>
	);
}

export default RoomColumn;