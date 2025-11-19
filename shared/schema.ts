import { z } from "zod";

// k6 JSON output schema
export const k6MetricSchema = z.object({
  type: z.string(),
  contains: z.string(),
  values: z.record(z.number()).optional(),
});

export const k6ReportSchema = z.object({
  metrics: z.record(k6MetricSchema).optional(),
  root_group: z.any().optional(),
  state: z.object({
    isStdOutTTY: z.boolean().optional(),
    isStdErrTTY: z.boolean().optional(),
  }).optional(),
});

export type K6Report = z.infer<typeof k6ReportSchema>;
export type K6Metric = z.infer<typeof k6MetricSchema>;
