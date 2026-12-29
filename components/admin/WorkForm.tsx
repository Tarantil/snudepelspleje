"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabaseClient";
import { ImagePlus, LoaderCircle, Upload, X } from "lucide-react";

import classes from "./WorkForm.module.css";
import Input from "../controls/Input";
import Textarea from "../controls/Textarea";
import { Work } from "@/types/work";


  type WorkFormProps = {
    mode: "create" | "edit";
    initialData?: Work;
  };
  
  export default function WorkForm({
    mode,
    initialData,
  }: WorkFormProps) {
    const supabase = createClient();
    const router = useRouter();
  
    const [name, setName] = useState(initialData?.name ?? "");
    const [breed, setBreed] = useState(initialData?.breed ?? "");
    const [description, setDescription] = useState(
      initialData?.description ?? ""
    );
    const [beforeFile, setBeforeFile] = useState<File | null>(null);
    const [afterFile, setAfterFile] = useState<File | null>(null);
    const [isPublished, setIsPublished] = useState(
      initialData?.is_published ?? true
    );
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState("");

  async function uploadImage(file: File, userId: string, type: string) {
    const extension = file.name.split(".").pop() || "jpg";
    const filePath = `${userId}/${crypto.randomUUID()}-${type}.${extension}`;

    const { error } = await supabase.storage
      .from("works")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (error) {
      throw error;
    }

    const { data } = supabase.storage
      .from("works")
      .getPublicUrl(filePath);

    return data.publicUrl;
  }


    async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setErrorMessage("");
    
        if (!beforeFile && !initialData?.before_image_url) {
        setErrorMessage("Vælg før-billede.");
        return;
        }
    
        if (!afterFile && !initialData?.after_image_url) {
        setErrorMessage("Vælg efter-billede.");
        return;
        }
    
        setLoading(true);
    
        try {
        const { data: userData, error: userError } =
            await supabase.auth.getUser();
    
        if (userError || !userData.user) {
            throw new Error("Du skal være logget ind.");
        }
    
        const userId = userData.user.id;
    
        const beforeImageUrl = beforeFile
            ? await uploadImage(beforeFile, userId, "before")
            : initialData!.before_image_url;
    
        const afterImageUrl = afterFile
            ? await uploadImage(afterFile, userId, "after")
            : initialData!.after_image_url;
    
        const workData = {
            name: name.trim(),
            breed: breed.trim() || null,
            description: description.trim() || null,
            before_image_url: beforeImageUrl,
            after_image_url: afterImageUrl,
            is_published: isPublished,
        };
    
        if (mode === "edit" && initialData) {
            const { error } = await supabase
            .from("works")
            .update(workData)
            .eq("id", initialData.id);
    
            if (error) {
            throw error;
            }
        } else {
            const { error } = await supabase
            .from("works")
            .insert(workData);
    
            if (error) {
            throw error;
            }
        }
    
        router.push("/admin/works");
        router.refresh();
        } catch (error) {
        console.error(error);
    
        setErrorMessage(
            error instanceof Error
            ? error.message
            : "Der opstod en fejl ved lagring."
        );
        } finally {
        setLoading(false);
        }
    }  

  return (
    <form className={classes.form} onSubmit={handleSubmit}>
        <Input 
            label="Navn"
            id="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
            placeholder="Hundens navn"
        />
        <Input 
            label="Race"
            id="breed"
            value={breed}
            onChange={(event) => setBreed(event.target.value)}
            placeholder="F.eks. Golden Retriever"
        />
        <Textarea
            label="Beskrivelse"
            id="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            rows={4}
            placeholder="Kort beskrivelse af grooming-resultatet"
        />

      
        <div className={classes.imageFields}>
        {/* Før-billede */}
        <div className={classes.imageField}>
            <label className={classes.imageLabel}>Før grooming *</label>

            <div className={classes.imageUpload}>
            {beforeFile || initialData?.before_image_url ? (
                <div className={classes.previewWrapper}>
                <img
                    className={classes.preview}
                    src={
                        beforeFile
                          ? URL.createObjectURL(beforeFile)
                          : initialData?.before_image_url
                    }
                    alt="Preview før grooming"
                />

                <label className={classes.replaceButton}>
                    <Upload size={15} />
                    Skift billede
                    <input
                    type="file"
                    accept="image/*"
                    className={classes.fileInput}
                    onChange={(event) =>
                        setBeforeFile(event.target.files?.[0] ?? null)
                    }
                    />
                </label>

                <button
                    type="button"
                    className={classes.removeButton}
                    aria-label="Fjern før-billede"
                    onClick={() => setBeforeFile(null)}
                >
                    <X size={16} />
                </button>
                </div>
            ) : (
                <label className={classes.uploadArea}>
                <span className={classes.uploadIcon}>
                    <ImagePlus size={24} strokeWidth={1.5} />
                </span>

                <span className={classes.uploadTitle}>
                    Upload før-billede
                </span>

                <span className={classes.uploadDescription}>
                    Vælg et billede fra din enhed
                </span>

                <span className={classes.chooseButton}>
                    Vælg billede
                </span>

                <input
                    type="file"
                    accept="image/*"
                    className={classes.fileInput}
                    onChange={(event) =>
                    setBeforeFile(event.target.files?.[0] ?? null)
                    }
                />
                </label>
            )}
            </div>
        </div>

        {/* Efter-billede */}
        <div className={classes.imageField}>
            <label className={classes.imageLabel}>Efter grooming *</label>

            <div className={classes.imageUpload}>
            {afterFile || initialData?.after_image_url ? (
                <div className={classes.previewWrapper}>
                <img
                    className={classes.preview}
                    src={
                        afterFile
                          ? URL.createObjectURL(afterFile)
                          : initialData?.after_image_url
                    }
                    alt="Preview efter grooming"
                />

                <label className={classes.replaceButton}>
                    <Upload size={15} />
                    Skift billede
                    <input
                    type="file"
                    accept="image/*"
                    className={classes.fileInput}
                    onChange={(event) =>
                        setAfterFile(event.target.files?.[0] ?? null)
                    }
                    />
                </label>

                <button
                    type="button"
                    className={classes.removeButton}
                    aria-label="Fjern efter-billede"
                    onClick={() => setAfterFile(null)}
                >
                    <X size={16} />
                </button>
                </div>
            ) : (
                <label className={classes.uploadArea}>
                <span className={classes.uploadIcon}>
                    <ImagePlus size={24} strokeWidth={1.5} />
                </span>

                <span className={classes.uploadTitle}>
                    Upload efter-billede
                </span>

                <span className={classes.uploadDescription}>
                    Vælg et billede fra din enhed
                </span>

                <span className={classes.chooseButton}>
                    Vælg billede
                </span>

                <input
                    type="file"
                    accept="image/*"
                    className={classes.fileInput}
                    onChange={(event) =>
                    setAfterFile(event.target.files?.[0] ?? null)
                    }
                />
                </label>
            )}
            </div>
        </div>
        </div>


      <label className={classes.publishToggle}>
        <input
          type="checkbox"
          checked={isPublished}
          onChange={(event) => setIsPublished(event.target.checked)}
        />
        <span>Publiceret i galleriet</span>
      </label>

      {errorMessage && (
        <p className={classes.error}>{errorMessage}</p>
      )}

      <button
        type="submit"
        className={`btn ${classes.submitButton}`}
        disabled={loading}
      >
        {loading ? (
        <>
            <LoaderCircle size={18} className={classes.spinner} />
            Gemmer...
        </>
        ) : (
        <>
            <ImagePlus size={18} />
            {mode === "edit" ? "Gem ændringer" : "Tilføj arbejde"}
        </>
        )}
      </button>
    </form>
  );
}
