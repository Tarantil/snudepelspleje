"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabaseClient";
import { LoaderCircle, Plus, Trash2, Scissors } from "lucide-react";
import Input from "../controls/Input";
import Textarea from "../controls/Textarea";
import classes from "./ServiceForm.module.css";
import { Service } from "@/types/services";
import Select from "../controls/Select";


type ServicePrice = {
  size: string;
  description: string;
  price: number;
};


type ServiceFormProps = {
  mode: "create" | "edit";
  initialData?: Service;
};

export default function ServiceForm({
  mode,
  initialData,
}: ServiceFormProps) {
  const supabase = createClient();
  const router = useRouter();

  const [name, setName] = useState(initialData?.name ?? "");
  const [slug, setSlug] = useState(initialData?.slug ?? "");
  const [description, setDescription] = useState(
    initialData?.description ?? ""
  );
  const [animalType, setAnimalType] = useState<
    "dog" | "cat" | "puppy"
  >(initialData?.animal_type ?? "dog");
  const [pricingType, setPricingType] = useState<"fixed" | "tiered">(
    initialData?.pricing_type ?? "tiered"
  );
  const [price, setPrice] = useState(
    initialData?.price?.toString() ?? ""
  );
  const [prices, setPrices] = useState<ServicePrice[]>(
    initialData?.prices ?? [
      { size: "", description: "", price: 0 },
    ]
  );
  const [duration, setDuration] = useState(
    initialData?.duration.toString() ?? "60"
  );
  const [includes, setIncludes] = useState(
    initialData?.includes.join("\n") ?? ""
  );
  const [icon, setIcon] = useState(initialData?.icon ?? "Scissors");
  const [displayOrder, setDisplayOrder] = useState(
    initialData?.display_order.toString() ?? "0"
  );
  const [isPublished, setIsPublished] = useState(
    initialData?.is_published ?? true
  );

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  function generateSlug(value: string) {
    return value
      .toLowerCase()
      .trim()
      .replace(/æ/g, "ae")
      .replace(/ø/g, "o")
      .replace(/å/g, "a")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function handleNameChange(value: string) {
    setName(value);

    if (mode === "create") {
      setSlug(generateSlug(value));
    }
  }

  function updatePrice(
    index: number,
    field: keyof ServicePrice,
    value: string
  ) {
    setPrices((current) =>
      current.map((item, i) =>
        i === index
          ? {
              ...item,
              [field]: field === "price" ? Number(value) : value,
            }
          : item
      )
    );
  }

  function addPrice() {
    setPrices((current) => [
      ...current,
      { size: "", description: "", price: 0 },
    ]);
  }

  function removePrice(index: number) {
    setPrices((current) => current.filter((_, i) => i !== index));
  }

  async function handleSubmit(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();
    setErrorMessage("");

    if (!name.trim() || !slug.trim()) {
      setErrorMessage("Udfyld navn og slug.");
      return;
    }

    if (pricingType === "fixed" && Number(price) <= 0) {
      setErrorMessage("Indtast en gyldig pris.");
      return;
    }

    if (
      pricingType === "tiered" &&
      prices.some(
        (item) => !item.size.trim() || Number(item.price) <= 0
      )
    ) {
      setErrorMessage("Udfyld størrelse og pris for alle prisniveauer.");
      return;
    }

    setLoading(true);

    try {
      const serviceData = {
        name: name.trim(),
        slug: slug.trim(),
        description: description.trim() || null,
        animal_type: animalType,
        pricing_type: pricingType,
        price: pricingType === "fixed" ? Number(price) : null,
        prices:
          pricingType === "tiered"
            ? prices.map((item) => ({
                size: item.size.trim(),
                description: item.description.trim(),
                price: Number(item.price),
              }))
            : [],
        duration: Number(duration),
        includes: includes
          .split("\n")
          .map((item) => item.trim())
          .filter(Boolean),
        icon: icon.trim() || null,
        display_order: Number(displayOrder),
        is_published: isPublished,
      };

      if (mode === "edit" && initialData) {
        const { error } = await supabase
          .from("services")
          .update(serviceData)
          .eq("id", initialData.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from("services")
          .insert(serviceData);

        if (error) throw error;
      }

      router.push("/admin/services");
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
      <div className={classes.fieldsGrid}>
        <Input
          label="Navn"
          id="name"
          value={name}
          onChange={(event) => handleNameChange(event.target.value)}
          required
          placeholder="F.eks. Fuld pelspleje"
        />

        <Input
          label="Slug"
          id="slug"
          value={slug}
          onChange={(event) => setSlug(event.target.value)}
          required
          placeholder="fuld-pelspleje"
        />
      </div>

      <Textarea
        label="Beskrivelse"
        id="description"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        rows={4}
        placeholder="Beskriv behandlingen"
      />

      <div className={classes.fieldsGrid}>
      <Select
            label="Dyretype"
            placeholder="Vælg dyretype"
            value={animalType}
            onChange={(value) =>
                setAnimalType(value as typeof animalType)
            }
            options={[
                { label: "Hund", value: "dog" },
                { label: "Kat", value: "cat" },
                { label: "Hvalp", value: "puppy" },
            ]}
        />
          <Select
            label="Pristype"
            placeholder="Vælg"
            value={pricingType}
            onChange={(value) =>
              setPricingType(value as typeof pricingType)
            }
            options={[
                {
                  value: "fixed",
                  label: "Fast pris",
                },
                {
                  value: "tiered",
                  label: "Pris efter størrelse",
                },
            ]}
            />
      </div>

      {pricingType === "fixed" ? (
        <Input
          label="Pris (kr.)"
          id="price"
          type="number"
          value={price}
          onChange={(event) => setPrice(event.target.value)}
          required
        />
      ) : (
        <div className={classes.priceSection}>
          <div className={classes.sectionHeading}>
            <h3>Priser efter størrelse</h3>
            <button
              type="button"
              className={classes.addButton}
              onClick={addPrice}
            >
              <Plus size={16} />
              Tilføj pris
            </button>
          </div>

          {prices.map((item, index) => (
            <div className={classes.priceRow} key={index}>
              <Input
                label="Størrelse"
                id={`size-${index}`}
                value={item.size}
                onChange={(event) =>
                  updatePrice(index, "size", event.target.value)
                }
                required
                placeholder="F.eks. Lille"
              />

              <Input
                label="Beskrivelse"
                id={`price-description-${index}`}
                value={item.description}
                onChange={(event) =>
                  updatePrice(index, "description", event.target.value)
                }
                placeholder="F.eks. Op til 5 kg"
              />

              <Input
                label="Pris (kr.)"
                id={`price-${index}`}
                type="number"
                value={item.price.toString()}
                onChange={(event) =>
                  updatePrice(index, "price", event.target.value)
                }
                required
              />

              <button
                type="button"
                className={classes.removePriceButton}
                onClick={() => removePrice(index)}
                aria-label="Fjern pris"
                disabled={prices.length === 1}
              >
                <Trash2 size={17} />
              </button>
            </div>
          ))}
        </div>
      )}

      <div className={classes.fieldsGrid}>
        <Input
          label="Varighed (min.)"
          id="duration"
          type="number"
          value={duration}
          onChange={(event) => setDuration(event.target.value)}
          required
        />

        <Input
          label="Visningsrækkefølge"
          id="displayOrder"
          type="number"
          value={displayOrder}
          onChange={(event) => setDisplayOrder(event.target.value)}
          required
        />
      </div>

      <Textarea
        label="Behandlingen inkluderer"
        id="includes"
        value={includes}
        onChange={(event) => setIncludes(event.target.value)}
        rows={5}
        placeholder={"Bad\nFøn\nKlip"}
      />

      <Input
        label="Ikon"
        id="icon"
        value={icon}
        onChange={(event) => setIcon(event.target.value)}
        placeholder="Scissors"
      />

      <label className={classes.publishToggle}>
        <input
          type="checkbox"
          checked={isPublished}
          onChange={(event) => setIsPublished(event.target.checked)}
        />
        <span>Publiceret på hjemmesiden</span>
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
            <Scissors size={18} />
            {mode === "edit" ? "Gem ændringer" : "Tilføj behandling"}
          </>
        )}
      </button>
    </form>
  );
}
