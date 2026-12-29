"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Clock4 } from "lucide-react";

import classes from "./Step.module.css";
import Select from "../../controls/Select";
import { Service } from "@/types/services";
import { createClient } from "@/lib/supabaseClient";

type PackageSelectorProps = {
  activePackage: string | null;
  activeSize: string | null;

  onActivePackage: (id: string | null) => void;
  onActiveSize: (id: string | null) => void;
  onSelectedService: (service: Service | null) => void;
};

export default function PackageSelector({
  activePackage,
  activeSize,
  onActivePackage,
  onActiveSize,
  onSelectedService,
}: PackageSelectorProps) {
  const searchParams = useSearchParams();
  const serviceId = searchParams.get("service");

  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const supabase = createClient();

    const fetchServices = async () => {
      setLoading(true);
      setError(null);

      const { data, error } = await supabase
        .from("services")
        .select("*")
        .eq("is_published", true)
        .order("display_order", { ascending: true });

      if (error) {
        console.error("Error fetching services:", error);
        setError("Kunne ikke hente behandlinger. Prøv igen.");
        setServices([]);
      } else {
        setServices((data ?? []) as Service[]);
      }

      setLoading(false);
    };

    fetchServices();
  }, []);

  // Select service from URL
  useEffect(() => {
    if (!serviceId || services.length === 0) return;

    const selectedService = services.find(
      (service) => service.id === serviceId
    );

    if (selectedService) {
      onActivePackage(selectedService.id);
      onActiveSize(null);
      onSelectedService(selectedService);
    }
  }, [
    serviceId,
    services,
    onActivePackage,
    onActiveSize,
    onSelectedService,
  ]);

  const handlePackageChange = (id: string) => {
    const selectedService = services.find((service) => service.id === id);

    onActivePackage(id);
    onActiveSize(null);
    onSelectedService(selectedService ?? null);
  };

  if (loading) {
    return <p>Henter behandlinger...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  if (services.length === 0) {
    return <p>Der er ingen behandlinger tilgængelige.</p>;
  }

  return (
    <div className={classes.packages}>
      {services.map((item) => (
        <label key={item.id} className={classes.package}>
          <div className={classes.packageContent}>
            <h5>{item.name}</h5>

            {item.description && <p>{item.description}</p>}

            <div className={classes.duration}>
              <Clock4 strokeWidth={1} />
              ca. {item.duration} min.
            </div>
          </div>

          <input
            type="radio"
            name="package"
            value={item.id}
            checked={activePackage === item.id}
            onChange={() => handlePackageChange(item.id)}
          />

          {activePackage === item.id &&
            item.pricing_type === "tiered" && (
              <div className={classes.size}>
                <Select
                  label="Vælg størrelse"
                  placeholder="Vælg"
                  onChange={onActiveSize}
                  value={activeSize}
                  options={item.prices.map((price) => ({
                    value: price.size,
                    label: price.description
                      ? `${price.size} (${price.description})`
                      : price.size,
                  }))}
                />
              </div>
            )}
        </label>
      ))}
    </div>
  );
}
