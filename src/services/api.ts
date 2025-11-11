import { ApiResponse, ApiUser, User } from '../types/user';

const API_URL = 'https://randomuser.me/api/?results=10';

export const transformApiUser = (apiUser: ApiUser): User => {
  return {
    id: apiUser.login.uuid,
    name: `${apiUser.name.first} ${apiUser.name.last}`,
    email: apiUser.email,
    picture: apiUser.picture.large,
    gender: apiUser.gender,
    location: {
      city: apiUser.location.city,
      state: apiUser.location.state,
      country: apiUser.location.country,
    },
    phone: apiUser.phone,
    cell: apiUser.cell,
    dob: apiUser.dob,
    registered: apiUser.registered,
    nat: apiUser.nat,
  };
};

export const fetchUsers = async (): Promise<User[]> => {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data: ApiResponse = await response.json();
    return data.results.map(transformApiUser);
  } catch (error) {
    console.error('Error fetching users:', error);
    throw error;
  }
};
