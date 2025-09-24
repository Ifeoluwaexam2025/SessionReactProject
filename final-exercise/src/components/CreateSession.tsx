import React from 'react'

export default function CreateSession() {
  return (
    <div>
      <form action="createSession">
        <h1>Create New Session</h1>
        <label htmlFor="title">Title:</label>
        <input type="text" id="title" name="title" required />
        <br />
        <label htmlFor="description">Description:</label>
        <textarea id="description" name="description" required></textarea>      
        <br />
        <label htmlFor="date">Date:</label>
        <input type="date" id="date" name="date" required />
        <br />
        <label htmlFor="time">Time:</label>
        <input type="time" id="time" name="time" required />
        <br />
        <label htmlFor="maxParticipants">Max Number of Participants:</label>
        <input type="number" id="maxParticipants" name="maxParticipants" required />
        <br />
        <label htmlFor="sessionType">Session Type:</label>
        <select id="sessionType" name="sessionType" required>
          <option value="private">Private</option>
          <option value="public">Public</option>
        </select>
        <br />
        <button type="submit">Create Session</button>
      </form>
    </div>
  )
}
