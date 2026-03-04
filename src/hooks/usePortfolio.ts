import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export interface PortfolioImage {
    id: string;
    title: string;
    category: string;
    description: string;
    image_url: string;
    created_at: string;
}

export const usePortfolio = () => {
    const [images, setImages] = useState<PortfolioImage[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchImages = async () => {
            try {
                const { data, error } = await supabase
                    .from("portfolio_images")
                    .select("*")
                    .order("created_at", { ascending: false });

                if (error) throw error;

                setImages(data || []);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchImages();
    }, []);

    return { images, loading, error };
};
