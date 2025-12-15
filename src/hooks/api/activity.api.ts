import type {
  GetActivityConstsResponse,
  GetActivityResponse,
} from "@/types/api-response";
import type { ActivityFormValues } from "@/types/ui";
import { useEffect, useState } from "react";

export const useGetActivityConsts = () => {
  const [consts, setConsts] = useState<{
    categories: GetActivityConstsResponse["data"]["categories"];
    tiers: GetActivityConstsResponse["data"]["tiers"];
  } | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const execFetch = async () => {
    try {
      setLoading(true);
      const request = await fetch("/api/activity/consts", {
        headers: { "Content-Type": "application/json" },
      });

      if (request.ok) {
        const response = (await request.json()) as GetActivityConstsResponse;

        const {
          data: { categories, tiers },
        } = response;
        setConsts({ categories, tiers });
      }
    } catch (err) {
      console.error(err);
      setConsts(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    execFetch();
  }, []);
  return {
    consts,
    loading,
  };
};

export const useGetActivity = () => {
  const [activity, setActivity] = useState<ActivityFormValues | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const execFetch = async () => {
    try {
      setLoading(true);
      const request = await fetch("/api/activity", {
        headers: { "Content-Type": "application/json" },
      });
      if (request.ok) {
        const response = (await request.json()) as GetActivityResponse;
        const { data } = response;
        setActivity(data);
      }
    } catch (err) {
      console.error(err);
      setActivity(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    execFetch();
  }, []);

  return {
    activity,
    loading,
  };
};

export const useUpdateUncompletedActivity = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const handleUpdate = async (formValues: Partial<ActivityFormValues>) => {
    try {
      setLoading(true);
      await fetch("/api/activity", {
        method: "PATCH",
        body: JSON.stringify(formValues),
        headers: { "Content-Type": "application/json" },
      });
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };
  return {
    loading,
    handleUpdate,
  };
};

export const useSubmitActivityFormValues = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const handleSubmit = async (input: ActivityFormValues) => {
    try {
      setLoading(true);
      const { _id: id, ...activity } = input;
      await fetch("/api/activity", {
        method: "POST",
        body: JSON.stringify({ id, activity }),
        headers: { "Content-Type": "application/json" },
      });
    } catch (err) {
    } finally {
      setLoading(false);
    }
  };
  return {
    loading,
    handleSubmit,
  };
};
