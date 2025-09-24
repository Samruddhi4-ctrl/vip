"use client";

import React, { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import FormField from "@/app/components/FormField"; // Adjust path if different
import { Button } from "@/app/components/ui/button";

interface InterviewFormValues {
  topic: string;
  experience: string;
  role: string;
}

interface VapiResponse {
  questions: string[];
  answers?: string[];
  error?: string;
}

const InterviewForm = ({ interviewId }: { interviewId?: string }) => {
  const { control, handleSubmit, reset } = useForm<InterviewFormValues>({
    defaultValues: {
      topic: "",
      experience: "",
      role: "",
    },
  });

  const [loading, setLoading] = useState(false);
  const [vapiData, setVapiData] = useState<VapiResponse | null>(null);

  const onSubmit: SubmitHandler<InterviewFormValues> = async (data) => {
    setLoading(true);
    setVapiData(null);

    try {
      // Call Vapi AI API
      const res = await fetch("/api/vapi/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          question: data.topic,
        }),
      });

      const result = await res.json();
      setVapiData(result);

      // Optionally reset the form
      // reset();
    } catch (err: any) {
      console.error("Error calling Vapi API:", err);
      setVapiData({ questions: [], error: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-lg mx-auto p-4">
      <h2 className="text-xl font-semibold mb-4">Mock Interview Form</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={control}
          name="topic"
          label="Topic"
          placeholder="Enter the topic to generate questions"
        />
        <FormField
          control={control}
          name="experience"
          label="Experience"
          placeholder="Your experience in years"
          type="text"
        />
        <FormField
          control={control}
          name="role"
          label="Role"
          placeholder="Role you are applying for"
        />
        <Button type="submit" disabled={loading}>
          {loading ? "Generating..." : "Generate Questions"}
        </Button>
      </form>

      {vapiData && (
        <div className="mt-6">
          {vapiData.error ? (
            <p className="text-red-500">Error: {vapiData.error}</p>
          ) : (
            <div>
              <h3 className="text-lg font-medium mb-2">Generated Questions:</h3>
              <ul className="list-disc pl-5">
                {vapiData.questions.map((q, idx) => (
                  <li key={idx}>{q}</li>
                ))}
              </ul>
              {vapiData.answers && (
                <>
                  <h4 className="mt-4 font-medium">Answers:</h4>
                  <ul className="list-disc pl-5">
                    {vapiData.answers.map((a, idx) => (
                      <li key={idx}>{a}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default InterviewForm;
