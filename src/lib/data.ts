import type { Incident, IncidentUpdate } from './toil/types';

const incidents: Incident[] = [];

const incidentUpdates: IncidentUpdate[] = [];

export async function getIncidents(): Promise<Incident[]> {
    return Promise.resolve(incidents);
}

export async function getIncidentUpdates(incidentId: string): Promise<IncidentUpdate[]> {
    return Promise.resolve(incidentUpdates.filter(u => u.incidentId === incidentId));
}