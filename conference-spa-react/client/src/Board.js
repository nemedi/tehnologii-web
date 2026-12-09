import {useEffect} from 'react';
import {useDispatch, useStoreState} from './store';
import {rooms as roomsApi} from './api';
import RoomColumn from './RoomColumn';

function Board() {
  const dispatch = useDispatch();
  const {rooms} = useStoreState();
  const loadRooms = async () => {
    const loaded = await roomsApi.list();
    if (loaded) {
      dispatch({type: 'rooms/loaded', rooms: loaded});
    }
  };
  useEffect(() => {loadRooms();}, []);
  return (
  <div className="container">
    {
      rooms.map((room, index) => <RoomColumn key={index} room={room} index={index} width={100 / rooms.length - 1} />)
    }
  </div>
  )
}

export default Board;
