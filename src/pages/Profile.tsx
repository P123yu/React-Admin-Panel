import { Camera, RotateCcw, Save } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useUserStore } from "../store/useUserStore";

// Import your custom UI components
import { Card } from "../components/ui/Card";
import { Input } from "../components/ui/Input";

interface ProfileFormData {
  fullName: string;
  email: string;
}

const Profile = () => {
  const { user, setUser } = useUserStore();
  const [avatarPreview, setAvatarPreview] = useState<string>(
    user?.avatar || "",
  );

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ProfileFormData>({
    defaultValues: {
      fullName: user?.name || "",
      email: user?.email || "",
    },
  });

  // Sync form if user data loads late
  useEffect(() => {
    if (user) {
      setValue("fullName", user.name);
      setValue("email", user.email);
      setAvatarPreview(user.avatar);
    }
  }, [user, setValue]);

  // Handle Image Upload
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onSubmit = (data: ProfileFormData) => {
    if (user) {
      setUser({
        ...user,
        name: data.fullName,
        email: data.email,
        avatar: avatarPreview,
      });
      alert("Profile updated successfully!");
    }
  };

  const handleReset = () => {
    setValue("fullName", user?.name || "");
    setValue("email", user?.email || "");
    setAvatarPreview(user?.avatar || "");
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">
          Profile Settings
        </h1>
        <p className="text-gray-500 dark:text-gray-400">
          Manage your account details and preferences.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* LEFT COLUMN: User Info Card */}
        <Card className="lg:col-span-1 flex flex-col items-center text-center h-fit">
          {/* Avatar Upload - Custom styling needed for the specific 'hover overlay' effect */}
          <div className="relative group cursor-pointer mb-4">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-gray-100 dark:border-gray-700 shadow-sm">
              <img
                src={avatarPreview}
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            {/* Overlay */}
            <label
              htmlFor="avatar-upload"
              className="absolute inset-0 bg-black/40 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 cursor-pointer"
            >
              <Camera className="text-white" size={32} />
            </label>
            <input
              id="avatar-upload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
          </div>

          <h2 className="text-xl font-bold text-gray-800 dark:text-white">
            {user?.name}
          </h2>
          <span className="text-sm text-gray-500 dark:text-gray-400 uppercase tracking-wide mt-1 bg-gray-100 dark:bg-gray-800 px-3 py-1 rounded-full">
            {user?.role}
          </span>

          <div className="w-full mt-6 pt-6 border-t border-gray-100 dark:border-gray-700 flex justify-between px-4">
            <div className="text-center">
              <span className="block font-bold text-lg text-gray-800 dark:text-white">
                12
              </span>
              <span className="text-xs text-gray-500">Projects</span>
            </div>
            <div className="text-center">
              <span className="block font-bold text-lg text-gray-800 dark:text-white">
                85%
              </span>
              <span className="text-xs text-gray-500">Tasks</span>
            </div>
            <div className="text-center">
              <span className="block font-bold text-lg text-gray-800 dark:text-white">
                4.9
              </span>
              <span className="text-xs text-gray-500">Rating</span>
            </div>
          </div>
        </Card>

        {/* RIGHT COLUMN: Edit Form */}
        <Card title="Edit Details" className="lg:col-span-2">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Using your custom Input Component */}
              <Input
                label="Full Name"
                placeholder="John Doe"
                {...register("fullName", { required: "Full name is required" })}
                error={errors.fullName?.message}
              />

              <Input
                label="Email Address"
                type="email"
                placeholder="john@example.com"
                {...register("email", { required: "Email is required" })}
                error={errors.email?.message}
              />
            </div>

            {/* Buttons */}
            <div className="flex justify-end gap-4 pt-2">
              <button
                type="button"
                onClick={handleReset}
                className="px-5 py-2.5 rounded-lg border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 font-medium flex items-center gap-2 transition-all"
              >
                <RotateCcw size={18} />
                Reset
              </button>

              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-primary-600 hover:bg-primary-700 text-white font-medium flex items-center gap-2 shadow-lg shadow-primary-500/20 transition-all"
              >
                <Save size={18} />
                Save Changes
              </button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Profile;
