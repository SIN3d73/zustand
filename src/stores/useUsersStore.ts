import { create } from 'zustand'
import { immer } from 'zustand/middleware/immer'
import { useShallow } from 'zustand/react/shallow';

export type Address = {
  street: string
  city: string
  state: string
  zip: string
  country: string
}

export type User = {
  id: string
  name: string
  profile: {
    contact: {
      address: Address
    }
  }
}
type Updater = (addr: Address) => void;
type UsersState = {
  users: Record<string, User>
  updateUserAddress: (id: string, updater: Updater) => void
}

const defaultAddress: Address = {
  street: '',
  city: '',
  state: '',
  zip: '',
  country: '',
}

const seedUser: Record<string, User> = {
  '1': {id: '1', name: 'Ada Lovelace', profile: {contact: {address: {...defaultAddress}}}},
  '2': {id: '2', name: 'Alan Turing', profile: {contact: {address: {...defaultAddress}}}},
  '3': {id: '3', name: 'Grace Hopper', profile: {contact: {address: {...defaultAddress}}}},
}

export const useUsersStore = create<UsersState>()(
  immer((set) => ({
    users: seedUser,

    updateUserAddress: (id, updater) =>
      set((draft) => {
        const user = draft.users[id]
        if (!user) return
        updater(user.profile.contact.address)
      }),
  }))
)

export const useGetAllUsers = () => useUsersStore(useShallow((s) => Object.values(s.users)))
// export const useUserAddress = (id: string) => useUsersStore(useShallow((s) => ({
//   address: s.users[id].profile.contact.address,
//   updateAddress: (updater: Updater) => s.updateUserAddress(id, updater),
// })))
export const useUserAddress = (id: string) => {
  const address = useUsersStore(useShallow((s) => s.users[id]?.profile.contact.address))
  const updateUserAddress = useUsersStore(useShallow((s) => s.updateUserAddress))
  const updateAddress = (updater: Updater) => updateUserAddress(id, updater)
  return { address, updateAddress }
}

export const useUserName = (id: string) => useUsersStore(useShallow((s) => s.users[id].name))
