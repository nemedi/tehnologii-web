import React, {useState, useEffect} from 'react';
import {useParams, useNavigate} from "react-router-dom";
import {speakers} from './api';
import './confirmDialog';

function SpeakerForm() {
	const navigate = useNavigate();
	const {speakerId} = useParams();
	const [speaker, setSpeaker] = useState({
		firstName: '',
		lastName: '',
		affiliation: ''
	});
	const loadSpeaker = async (speakerId) => {
		if (speakerId && speakerId !== 'new') {
			const loaded = await speakers.get(speakerId);
			if (loaded) {
				setSpeaker(loaded);
			}
		}
	}
	useEffect(() => {loadSpeaker(speakerId);} , [speakerId]);	
	async function saveSpeaker() {
		const saved = speakerId === 'new'
			? await speakers.create(speaker)
			: await speakers.update(speakerId, speaker);
		if (saved) {
			navigate('/');
		}
	}
	async function deleteSpeaker() {
		if (speakerId && speakerId !== 'new'
			&& await document.getElementById('dialog')
				.confirmDialog('Are you sure you want to remove this speaker?')) {
			if (await speakers.remove(speakerId)) {
				navigate('/');
			}
		}
	}
	function set(property, value) {
		const record = {...speaker};
		record[property] = value;
		setSpeaker(record);
	}
	return (
		<div className="form">
			<h1>Speaker</h1>
			<form onSubmit={saveSpeaker} onReset={() => navigate('/')}>
				<label>First Name</label>
				<input type="text" value={speaker.firstName}
					onChange={event => set('firstName', event.target.value)}/>
				<label>Last Name</label>
				<input type="text" value={speaker.lastName}
					onChange={event => set('lastName', event.target.value)}/>
				<label>Affiliation</label>
				<input type="text" value={speaker.affiliation}
					onChange={event => set('affiliation', event.target.value)}/>
				<div className="buttons">
					<input type="submit" className="save" value="Save"/>
					{speaker.id && speaker.id !== 'new' && <input type="button" className="delete"
						value="Delete" onClick={deleteSpeaker}/>}
					<input type="reset" value="Cancel"/>
				</div>
			</form>
			<div id="dialog" className="modal-dialog"/>
		</div>
	);
}

export default SpeakerForm;