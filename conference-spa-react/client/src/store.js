import React, {createContext, useContext, useReducer} from 'react';

const initialState = {
	rooms: [],
	sessionsByRoom: {}
};

function reducer(state, action) {
	switch (action.type) {
		case 'rooms/loaded':
			return {...state, rooms: action.rooms};
		case 'sessions/loaded':
			return {
				...state,
				sessionsByRoom: {...state.sessionsByRoom, [action.roomId]: action.sessions}
			};
		default:
			return state;
	}
}

const StateContext = createContext(initialState);
const DispatchContext = createContext(() => {});

export function StoreProvider({children}) {
	const [state, dispatch] = useReducer(reducer, initialState);
	return (
		<DispatchContext.Provider value={dispatch}>
			<StateContext.Provider value={state}>{children}</StateContext.Provider>
		</DispatchContext.Provider>
	);
}

// Returns the dispatch function used to send actions to the reducer.
export const useDispatch = () => useContext(DispatchContext);
// Returns the current state.
export const useStoreState = () => useContext(StateContext);
