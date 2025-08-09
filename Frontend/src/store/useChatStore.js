import { create } from 'zustand';
import toast from 'react-hot-toast';
import axiosInstance from '../lib/axios.js';
import { useAuthStore } from './useAuthStore.js';  // Importing useAuthStore for socket access

export const useChatStore = create((set, get) => ({
  messages: [],  // ✅ renamed from `message`
  users: [],
  selectedUser: null,
  isUserLoading: false,
  isMessageLoading: false,

  getUsers: async () => {
    set({ isUserLoading: true });
    try {
      const res = await axiosInstance.get('/messages/users');
      set({ users: res.data });
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch users");
    } finally {
      set({ isUserLoading: false });
    }
  },

  getMessages: async (userId) => {
    set({ isMessageLoading: true });
    try {
      const res = await axiosInstance.get(`/messages/${userId}`);
      set({ messages: res.data });  // ✅ storing in `messages`
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to fetch messages");
    } finally {
      set({ isMessageLoading: false });
    }
  },

  sendMessage: async (messageData) => {
    const { selectedUser, messages } = get();  // ✅ use correct key
    try {
      const res = await axiosInstance.post(`/messages/send/${selectedUser._id}`, messageData);
      set({ messages: [...messages, res.data] });  // ✅ append to messages
    } catch (error) {
      toast.error(error?.response?.data?.message || "Failed to send message");
    }
  },



  subscribeToNewMessages: (callback) => {
    const {selectedUser} = get()
    if(!selectedUser) return ; 

    const socket = useAuthStore.getState().socket;

   socket.on("newMessage", (newMessage) => {
    const isMessageSentFromSelectedUser = newMessage.senderId===selectedUser._id;
    if(!isMessageSentFromSelectedUser) return ;

    set({ messages: [...get().messages, newMessage] ,
    });
  });
},

unsubscribeFromMessages: () => {
  const socket = useAuthStore.getState().socket;
  socket.off("newMessage");
},


  setSelectedUser: (selectedUser) => set({ selectedUser }),
}));




















// import { create } from 'zustand';
// import toast from 'react-hot-toast';
// import axiosInstance from '../lib/axios.js';

// export const useChatStore = create((set, get) => ({
//   message: [],
//   users: [], // changed from `user` to `users`
//   selectedUser: null,
//   isUserLoading: false,
//   isMessageLoading: false, // was {}, changed to boolean for consistency

// getUsers: async () => {
//     set({ isUserLoading: true });
//     try {
//       const res = await axiosInstance.get('/messages/users'); // ✅ Corrected endpoint
//       set({ users: res.data });
//     } catch (error) {
//       toast.error(error?.response?.data?.message || "Failed to fetch users");
//     } finally {
//       set({ isUserLoading: false });
//     }
//   },

// getMessages: async (userId) => {
//     set({ isMessageLoading: true });
//     try {
//       const res = await axiosInstance.get(`/messages/${userId}`); // ✅ Backend route must match
//       set({ message: res.data });
     

//     } catch (error) {
//       toast.error(error?.response?.data?.message || "Failed to fetch messages");
//     } finally {
//       set({ isMessageLoading: false });
//     }
//   },

// sendMessage: async (messageData) => {
//   const {selectedUser, messages} = get()

//   try{
//     const res = await axiosInstance.post(`/messages/send/${selectedUser._id}`, messageData);
//     set({ messages: [...messages, res.data] });


//   } catch(error){
//     toast.error(error?.response?.data?.message || "Failed to send message");
//   }
// },
  
// setSelectedUser: (selectedUser) => set({ selectedUser }),
// }));
