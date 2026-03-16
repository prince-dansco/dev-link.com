import { create } from 'zustand';
import Api from "../../lib/axios"
import {toast} from "sonner"

export const useUserStore = create((set, get) => ({ 
user: null,
  loading: false,
  links: [],
  
  signUp: async ({email, password}) =>{
    try {
      console.log('Signup URL:', Api.defaults.baseURL + '/auth/signup'); 
      const {data} = await Api.post("/auth/signup", {email, password})
      set({user: data.user})
      console.log(get)
        return { success: true}
    } catch (error) {
        return { success: false, error: error.response?.data?.message };
        console.log('error from the register function');
        
    }
  }, 
  login: async ({email, password}) =>{
    try {
        const {data} = await Api.post("/auth/login", {email, password})
        set({user: data.user, links: data.user.links || []})
        return { success: true}
    } catch (error) {
        return { success: false, error: error.response?.data?.message };
        console.log('error from the register function');
        
    }
  }
,
logout: async ()=>{
    try {
        await Api.post("/auth/logout")
        set({user: null, link:[]})
    } catch (error) {
        console.log(error, "fail to logout");
    }
},

updateProfile: async (formData)=>{
   try {
        set({ loading: true });
        const { data } = await Api.put('/crud/update-profile', formData, {
            headers: { "Content-Type": "multipart/form-data" }
        });
        set({ user: data.user, loading: false }); 
        toast.success("Profile updated successfully!"); 
    } catch (error) {
        set({ loading: false });
        const message = error.response?.data?.message || "Profile update failed";
        toast.error(message);
    }
    
},


addLink: () => set((state) => ({
    links: [...state.links, { id: Date.now().toString(), platform: 'GitHub', url: '' }]
  })),

  removeLink: (id) => set((state) => ({
    links: state.links.filter(l => l.id !== id && l._id !== id)
  })),

  updateLinkLocal: (id, field, value) => set((state) => ({
    links: state.links.map(l => (l.id === id || l._id === id) ? { ...l, [field]: value } : l)
  })),

removeLink: async (linkId) => {
  try {
    set({ loading: true });
    
    const { data } = await Api.delete(`/crud/delete-one/${linkId}`);
    
    set((state) => ({
      links: state.links.filter(l => l._id !== linkId && l.id !== linkId),
      loading: false
    }));
    console.log(data)
    toast.success("Link removed successfully");
    return { success: true };
    
  } catch (error) {
    set({ loading: false });
    console.error("Remove failed", error);
    toast.error(error.response?.data?.message || "Failed to remove link");
    return { success: false, error: error.response?.data?.message };
  }
},

saveLinksToDB: async (newLinks) => {
  try {
    const normalize = (url) => url.trim().toLowerCase();
    const seen = new Set();
    const duplicates = newLinks.filter(link => {
      const normalized = normalize(link.url);
      if (seen.has(normalized)) return true;
      seen.add(normalized);
      return false;
    });

    if (duplicates.length > 0) {
      toast.error("Duplicate links are not allowed");
      return { success: false };
    }

    set({ loading: true });

    const { data } = await Api.put('/crud/update-links', { links: newLinks });
    set({
      links: data.links,
      loading: false
    });

    toast.success("Links saved successfully");

    return { success: true };

  } catch (error) {
    set({ loading: false });
    console.error("Save failed", error);
    toast.error("Failed to save links");
    return { success: false };
  }
},
getUserProfile: async () => {
  try {
    set({ loading: true });
    const { data } = await Api.get('/crud/profile');
    set({ 
      user: data.user, 
      links: data.user?.links || [],
      loading: false 
    });
    return { success: true, user: data.user };
  } catch (error) {
    set({ loading: false });
    console.error("Getting profile failed", error);
    return { success: false };
  }
}
}))

