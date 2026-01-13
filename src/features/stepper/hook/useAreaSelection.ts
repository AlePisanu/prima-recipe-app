import { useState, useEffect } from "react";
import { api } from "../../../services/api";
import { getErrorMessage } from "../../../lib/utils";

export const useAreaSelection = () => {
  const [areas, setAreas] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);

      try {
        const data = await api.getAreas();

        setAreas(data);
      } catch (err) {
        console.error(getErrorMessage(err));
        setError("Can't load areas");
      } finally {
        setIsLoading(false);
      }
    };

    loadData();
  }, []);

  return { areas, isLoading, error };
};
