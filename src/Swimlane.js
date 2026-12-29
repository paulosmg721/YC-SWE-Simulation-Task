import React from 'react';
import './Swimlane.css';

export default class Swimlane extends React.Component {
  render() {
    const { name, clients, dragulaRef } = this.props;

    return (
      <div className="Swimlane">
        <h3>{name}</h3>

        <div
          className="Swimlane-column"
          ref={dragulaRef}
        >
          {clients.map(client => (
            <div
              key={client.id}
              data-client-id={client.id}
              className={`shipping-card ${client.status}`}
            >
              <h5>{client.name}</h5>
              <p>{client.description}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }
}