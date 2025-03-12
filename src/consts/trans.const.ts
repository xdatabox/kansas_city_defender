export interface IActivityTypeItem {
  TYPE: string;
  DESC: string;
  ICON: string;
  VALUE: number;
}

export const ACTITIVITY_TYPE = {
  ICE_RAID_REPORTED: {
    TYPE: 'ICE Raid',
    DESC: 'ICE RAID REPORTED',
    ICON: './images/notifications/ice-raid.png',
    VALUE: 1,
  },
  CHECKPOINT_REPORTED: {
    TYPE: 'Checkpoint',
    DESC: 'CHECKPOINT REPORTED',
    ICON: './images/notifications/checkpoint.png',
    VALUE: 2,
  },
  ICE_SIGHTINGS_REPORTED: {
    TYPE: 'Sightings',
    DESC: 'ICE SIGHTINGS REPORTED',
    ICON: './images/notifications/sightings.png',
    VALUE: 3,
  },
  DEPORTATION_OPERATION: {
    TYPE: 'Deportation Raid',
    DESC: 'DEPORTATION OPERATION',
    ICON: './images/notifications/deportation.png',
    VALUE: 4,
  },
  SHELTER_AVAILABLE: {
    TYPE: 'Sanctuary',
    DESC: 'SHELTER AVAILABLE',
    ICON: './images/notifications/shelter.png',
    VALUE: 5,
  },
  MUTUAL_AID_SERVICES: {
    TYPE: 'Support Services',
    DESC: 'MUTUAL AID SERVICES',
    ICON: './images/notifications/mutual.png',
    VALUE: 6,
  },
};

export const ACTIVITY_ICONS = [
  './images/notifications/ice-raid.png',
  './images/notifications/checkpoint.png',
  './images/notifications/sightings.png',
  './images/notifications/deportation.png',
  './images/notifications/shelter.png',
  './images/notifications/mutual.png',
];
