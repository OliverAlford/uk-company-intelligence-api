import { CompaniesHouse } from "../lib/companies-house";
import { errorJson, json } from "../lib/http";
import { failureResponse } from "../lib/load";

export async function search(url: URL, ch: CompaniesHouse) {
  const query = (url.searchParams.get("q") || "").trim();
  if (query.length < 2 || query.length > 160) {
    return errorJson(400, "invalid_query", "Enter a search term between 2 and 160 characters.");
  }
  const r = await ch.search(query);
  if (!r.ok) {
    if (r.kind === "not_found") return json({ total_results: 0, items: [] });
    return failureResponse(r);
  }
  const data = r.data;
  if (!Array.isArray(data?.items)) {
    return errorJson(502, "upstream_unavailable", "Company search is temporarily unavailable.");
  }
  return json({
    total_results: data.total_results ?? data.items.length,
    items: data.items.map((item: any) => ({
      company_name: item.title,
      company_number: item.company_number,
      company_status: item.company_status,
      address: item.address_snippet ?? null,
    })),
  });
}
