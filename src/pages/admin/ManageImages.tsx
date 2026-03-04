import { useEffect, useState, useMemo } from "react";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { Plus, Trash2 } from "lucide-react";

interface PortfolioImage {
    id: string;
    title: string;
    category: string;
    description: string;
    image_url: string;
    created_at: string;
}

const CATEGORIES = ["Portraits", "Events", "Street", "Nature"];

const ManageImages = () => {
    const [images, setImages] = useState<PortfolioImage[]>([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [open, setOpen] = useState(false);
    const [activeCategory, setActiveCategory] = useState<string | null>(null);

    // Form State
    const [title, setTitle] = useState("");
    const [category, setCategory] = useState("");
    const [description, setDescription] = useState("");
    const [file, setFile] = useState<File | null>(null);

    const fetchImages = async () => {
        const { data, error } = await supabase
            .from("portfolio_images")
            .select("*")
            .order("created_at", { ascending: false });

        if (error) {
            toast.error("Error fetching images");
        } else {
            setImages(data || []);
        }

        setLoading(false);
    };

    useEffect(() => {
        fetchImages();
    }, []);

    // When images change, default to the first category
    useEffect(() => {
        if (!images.length) {
            setActiveCategory(null);
            return;
        }

        setActiveCategory((prev) => prev ?? images[0].category);
    }, [images]);

    const groupedByCategory = useMemo(() => {
        const map = new Map<string, PortfolioImage[]>();
        for (const img of images) {
            if (!map.has(img.category)) {
                map.set(img.category, []);
            }
            map.get(img.category)!.push(img);
        }
        return Array.from(map.entries());
    }, [images]);

    const activeImages = useMemo(() => {
        if (!activeCategory) return [];
        const group = groupedByCategory.find(([category]) => category === activeCategory);
        return group ? group[1] : [];
    }, [activeCategory, groupedByCategory]);

    const handleUpload = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!file || !title || !category) {
            toast.error("Please fill in all required fields");
            return;
        }

        setUploading(true);
        try {
            // 1. Upload to Storage
            const fileExt = file.name.split(".").pop();
            const fileName = `${Math.random()}.${fileExt}`;
            const filePath = `${fileName}`;

            const { error: uploadError } = await supabase.storage
                .from("portfolio")
                .upload(filePath, file);

            if (uploadError) throw uploadError;

            // 2. Get Public URL
            const {
                data: { publicUrl },
            } = supabase.storage.from("portfolio").getPublicUrl(filePath);

            // 3. Insert into Database
            const { error: dbError } = await supabase.from("portfolio_images").insert([
                {
                    title,
                    category,
                    description,
                    image_url: publicUrl,
                },
            ]);

            if (dbError) throw dbError;

            toast.success("Image uploaded successfully!");
            setOpen(false);
            resetForm();
            fetchImages();
        } catch (error: any) {
            toast.error(error.message || "Error uploading image");
        } finally {
            setUploading(false);
        }
    };

    const handleDelete = async (id: string, imageUrl: string) => {
        if (!window.confirm("Are you sure you want to delete this image?")) return;

        try {
            // Extract filename from URL properly
            // Supabase URL format: .../storage/v1/object/public/portfolio/filename.jpg
            const urlObj = new URL(imageUrl);
            const pathSegments = urlObj.pathname.split('/');
            // The file path in storage is the last segment if it's in the root of the bucket
            const filePath = pathSegments[pathSegments.length - 1];

            // 1. Delete from Storage
            const { error: storageError } = await supabase.storage
                .from("portfolio")
                .remove([filePath]);

            if (storageError) {
                console.error("Storage delete error:", storageError);
                // Only throw if verify strict consistency, otherwise allow DB delete to proceed if file is orphaned? 
                // For now, let's warn but proceed or fail safe. 
                // Getting exact path from URL can be tricky if folders are used.
                // Let's assume root for now based on upload logic.
            }

            // 2. Delete from Database
            const { error: dbError } = await supabase
                .from("portfolio_images")
                .delete()
                .eq("id", id);

            if (dbError) throw dbError;

            toast.success("Image deleted");
            setImages(images.filter((img) => img.id !== id));
        } catch (error: any) {
            toast.error(error.message || "Error deleting image");
        }
    };

    const resetForm = () => {
        setTitle("");
        setCategory("");
        setDescription("");
        setFile(null);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold tracking-tight">Gallery</h1>
                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                        <Button>
                            <Plus className="mr-2 h-4 w-4" /> Add Image
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add New Image</DialogTitle>
                        </DialogHeader>
                        <form onSubmit={handleUpload} className="space-y-4">
                            <div>
                                <Input
                                    placeholder="Title"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    required
                                />
                            </div>
                            <div>
                                <Select value={category} onValueChange={setCategory} required>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select Category" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {CATEGORIES.map((cat) => (
                                            <SelectItem key={cat} value={cat}>
                                                {cat}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            </div>
                            <div>
                                <Textarea
                                    placeholder="Description"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                            </div>
                            <div>
                                <Input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) => setFile(e.target.files?.[0] || null)}
                                    required
                                />
                            </div>
                            <Button type="submit" className="w-full" disabled={uploading}>
                                {uploading ? "Uploading..." : "Upload Image"}
                            </Button>
                        </form>
                    </DialogContent>
                </Dialog>
            </div>

            {loading ? (
                <div className="flex h-40 items-center justify-center text-sm text-muted-foreground">
                    Loading images...
                </div>
            ) : images.length === 0 ? (
                <div className="flex h-40 items-center justify-center text-sm text-muted-foreground">
                    No images found. Upload your first image to get started.
                </div>
            ) : (
                <div className="grid gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)] items-start">
                    {/* Category stacks */}
                    <div className="space-y-4">
                        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                            Categories
                        </p>
                        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                            {groupedByCategory.map(([categoryName, categoryImages]) => {
                                const preview = categoryImages[0];
                                const isActive = activeCategory === categoryName;

                                return (
                                    <button
                                        key={categoryName}
                                        type="button"
                                        onClick={() => setActiveCategory(categoryName)}
                                        className={`group relative overflow-hidden rounded-xl border text-left transition ${
                                            isActive
                                                ? "border-primary bg-muted/40"
                                                : "border-border bg-background/40 hover:border-primary/60"
                                        }`}
                                    >
                                        <div className="relative aspect-[4/3]">
                                            <img
                                                src={preview.image_url}
                                                alt={categoryName}
                                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                                            <div className="absolute inset-x-0 bottom-0 p-3">
                                                <p className="text-xs font-medium tracking-widest uppercase text-white/80">
                                                    {categoryName}
                                                </p>
                                                <p className="text-[11px] text-white/60">
                                                    {categoryImages.length} photo
                                                    {categoryImages.length === 1 ? "" : "s"}
                                                </p>
                                            </div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Images for active category */}
                    <div className="space-y-4">
                        <p className="text-xs font-medium tracking-widest text-muted-foreground uppercase">
                            {activeCategory ? `${activeCategory} Photos` : "Photos"}
                        </p>
                        <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
                            {activeImages.map((image) => (
                                <div
                                    key={image.id}
                                    className="group relative overflow-hidden rounded-xl bg-muted/40"
                                >
                                    <img
                                        src={image.image_url}
                                        alt={image.title}
                                        className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => handleDelete(image.id, image.image_url)}
                                        className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                                    >
                                        <span className="rounded-full bg-destructive px-3 py-1 text-xs font-medium text-destructive-foreground">
                                            Delete
                                        </span>
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageImages;
