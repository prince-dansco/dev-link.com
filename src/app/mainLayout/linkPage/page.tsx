"use client";

import React, { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { Plus } from "lucide-react";
import LinKPage from "../linkStaticpage/page";
import LinkCard from "../LinkCard";
import { useUserStore } from "../../store/useUserStore";
import { toast } from "sonner";

interface Link {
  id?: string;
  _id?: string;
  platform: string;
  url: string;
}

type FormValues = {
  links: {
    platform: string;
    url: string;
  }[];
};

export default function DevlinkDashBoard() {
  const {
    links,
    saveLinksToDB,
    removeLink,
    loading,
    addLink,
    updateLinkLocal,
    getUserProfile,
  } = useUserStore();

  const {
    register,
    control,
    reset,
    handleSubmit,
    formState: { isValid },
  } = useForm<FormValues>({
    defaultValues: {
      links: [],
    },
    mode: "onChange",
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "links",
  });

  useEffect(() => {
    getUserProfile();
  }, [getUserProfile]);

  useEffect(() => {
    if (links && links.length > 0) {
      reset({
        links: links.map((link: Link) => ({
          platform: link.platform,
          url: link.url,
        })),
      });
    } else {
      reset({ links: [] });
    }
  }, [links, reset]);

  const handleAddLink = () => {
    append({ platform: "GitHub", url: "" });
    addLink(); 
  };

  const handleRemoveLink = async (index: number, linkId?: string) => {
    if (linkId) {
      const result = await removeLink(linkId);
      if (result?.success) {
        remove(index); 
      }
    } else {
      remove(index);
    }
  };

  const handleUpdateLink = (index: number, field: string, value: string) => {
    // FIXED: Cast links as Link[] to access properties
    const linkId =
      (links as Link[])[index]?._id || (links as Link[])[index]?.id;
    if (linkId) {
      updateLinkLocal(linkId, field, value);
    }
  };

  const onSubmit = async (data: FormValues) => {
    try {
      const result = await saveLinksToDB(data.links);
      if (result?.success) {
        console.log("Links synced with MongoDB");
        toast.success("Links saved successfully");
      }
      reset();
    } catch (error) {
      console.error("Save failed:", error);
      toast.error("Failed to save links");
    }
  };

  return (
      <div className="sm:w-full md:max-w-[700px] w-full bg-white rounded-xl shadow-sm flex flex-col p-4 md:p-10 h-[650px]">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col h-full"
        >
          <h1 className="text-2xl md:text-4xl font-bold mb-2">
            Customize your links
          </h1>
          <p className="text-gray-500 text-sm mb-6">
            Add/edit/remove links below and then share all your profiles!
          </p>

          <button
            type="button"
            onClick={handleAddLink}
            className="w-full flex items-center rounded-xl mb-6 justify-center gap-3 border border-[#633CFF] text-[#633CFF] py-2 font-semibold hover:bg-[#EFEBFF] transition-all"
          >
            <Plus size={20} />
            Add new link
          </button>

          <div className="flex-grow overflow-y-auto pr-2 custom-scrollbar">
            {fields.length === 0 ? (
              <LinKPage />
            ) : (
              <div className="flex flex-col gap-5">
                {fields.map((field, index) => {
                  const storeLink = (links as Link[])[index];
                  return (
                    <LinkCard
                      key={field.id}
                      index={index}
                      register={register}
                      linkId={storeLink?._id || storeLink?.id}
                      onRemove={() =>
                        handleRemoveLink(index, storeLink?._id || storeLink?.id)
                      }
                      onUpdate={(fieldName, value) =>
                        handleUpdateLink(index, fieldName, value)
                      }
                      isDeleting={loading}
                      platformValue={storeLink?.platform || field.platform}
                      urlValue={storeLink?.url || field.url}
                    />
                  );
                })}
              </div>
            )}
          </div>

          <div className="mt-auto pt-6 border-t border-gray-200 flex justify-end">
            <button
              type="submit"
              disabled={loading || !isValid || fields.length === 0}
              className={`w-full md:w-auto md:px-7 py-3 transition-all rounded-lg text-white font-semibold 
                ${
                  isValid && fields.length > 0 && !loading
                    ? "bg-[#633CFF] cursor-pointer hover:bg-[#5333ee]"
                    : "bg-gray-300 cursor-not-allowed"
                }`}
            >
              {loading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    // </div>
  );
}
