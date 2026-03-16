"use client"
import { GripVertical, LinkIcon, ChevronDown } from "lucide-react";
import { UseFormRegister } from "react-hook-form";
import { useState, useEffect } from "react";

interface LinkCardProps {
  index: number;
  onRemove: () => void;
  onUpdate: (field: string, value: string) => void;
  register: UseFormRegister<any>;
  linkId?: string;
  isDeleting?: boolean;
  platformValue?: string;
  urlValue?: string;
}

export default function LinkCard({ 
  index, 
  onRemove, 
  onUpdate,
  register, 
  linkId,
  isDeleting = false,
  platformValue = "GitHub",
  urlValue = ""
}: LinkCardProps) {
  const [isRemoving, setIsRemoving] = useState(false);
  const [localPlatform, setLocalPlatform] = useState(platformValue);
  const [localUrl, setLocalUrl] = useState(urlValue);

  useEffect(() => {
    setLocalPlatform(platformValue);
  }, [platformValue]);
  
  console.log(linkId);

  useEffect(() => {
    setLocalUrl(urlValue);
  }, [urlValue]);

  const handleRemove = async () => {
    setIsRemoving(true);
    await onRemove();
    setIsRemoving(false);
  };

  const handlePlatformChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newValue = e.target.value;
    setLocalPlatform(newValue);
    onUpdate('platform', newValue);
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setLocalUrl(newValue);
    onUpdate('url', newValue);
  };

  const isLoading = isRemoving || isDeleting;

  return (
    <div className="sm:w-full bg-gray-50 p-5 rounded-xl border border-transparent hover:border-gray-200 transition-all">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-gray-500 font-bold">
          <GripVertical size={18} />
          <span>Link #{index + 1}</span>
        </div>
        <button
          type="button"
          onClick={handleRemove}
          disabled={isLoading}
          className={`text-gray-500 hover:text-red-500 text-sm font-medium transition-colors
            ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          {isRemoving ? "Removing..." : "Remove"}
        </button>
      </div>

      <div className="space-y-4">
        {/* Platform Select */}
        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-700">Platform</label>
          <div className="relative">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
              <LinkIcon size={16} />
            </div>
            <select
              {...register(`links.${index}.platform`)}
              value={localPlatform}
              onChange={handlePlatformChange}
              className="w-full bg-white border border-gray-300 rounded-lg py-2.5 pl-10 pr-4 appearance-none focus:outline-[#633CFF] focus:border-[#633CFF]"
              disabled={isLoading}
            >
              <option value="GitHub">GitHub</option>
              <option value="Frontend Mentor">Frontend Mentor</option>
              <option value="Twitter">Twitter</option>
              <option value="YouTube">YouTube</option>
              <option value="Facebook">Facebook</option>
              <option value='Twitch'>Twitch</option>
              <option value='Dev.to'>Dev.to</option>     
              <option value='Codewars'>Codewars</option>     
              <option value='freeCodeCamp'>freeCodeCamp</option>     
              <option value='LinkedIn'>LinkedIn</option>
              <option value='Hashnode'>Hashnode</option>
              <option value='Stack Overflow'>Stack Overflow</option>
            </select>
           
            <ChevronDown
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#633CFF]"
              size={18}
            />
          </div>
        </div>

        {/* Link Input */}
        <div className="flex flex-col gap-1">
          <label className="text-xs text-gray-700">Link</label>
          <div className="relative">
            <LinkIcon
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
              size={16}
            />
            <input
              type="url"
              placeholder="e.g. https://www.github.com/username"
              {...register(`links.${index}.url`, { 
                required: "URL is required",
                pattern: {
                  value: /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/,
                  message: "Please enter a valid URL"
                }
              })}
              value={localUrl}
              onChange={handleUrlChange}
              className="w-full bg-white border border-gray-300 rounded-lg py-2.5 pl-10 pr-4 focus:outline-[#633CFF] focus:border-[#633CFF]"
              disabled={isLoading}
            />
          </div>
        </div>
      </div>
    </div>
  );
}