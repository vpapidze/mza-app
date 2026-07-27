"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function loginAction(formData: FormData) {
  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");
  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    redirect(`/admin/login?error=${encodeURIComponent(error.message)}`);
  }

  redirect("/admin");
}

export async function logoutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}

export async function updateSettingsAction(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const payload = {
    phone: String(formData.get("phone") ?? ""),
    phone_display: String(formData.get("phone_display") ?? ""),
    email: String(formData.get("email") ?? ""),
    facebook: String(formData.get("facebook") ?? ""),
    address_street: String(formData.get("address_street") ?? ""),
    address_street_en: String(formData.get("address_street_en") ?? ""),
    address_street_ru: String(formData.get("address_street_ru") ?? ""),
    address_city: String(formData.get("address_city") ?? ""),
    address_city_en: String(formData.get("address_city_en") ?? ""),
    address_city_ru: String(formData.get("address_city_ru") ?? ""),
    address_country: String(formData.get("address_country") ?? ""),
    address_country_en: String(formData.get("address_country_en") ?? ""),
    address_country_ru: String(formData.get("address_country_ru") ?? ""),
    hours_weekday: String(formData.get("hours_weekday") ?? ""),
    hours_weekend: String(formData.get("hours_weekend") ?? ""),
    map_embed_query: String(formData.get("map_embed_query") ?? ""),
    updated_at: new Date().toISOString(),
  };

  const { error } = await supabase
    .from("site_settings")
    .upsert({ id: 1, ...payload });

  if (error) {
    redirect(`/admin/settings?error=${encodeURIComponent(error.message)}`);
  }

  revalidatePath("/", "layout");
  revalidatePath("/admin/settings");
  redirect("/admin/settings?saved=1");
}

export async function createSectionAction(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const title = String(formData.get("title") ?? "").trim();
  const title_en = String(formData.get("title_en") ?? "").trim() || null;
  const title_ru = String(formData.get("title_ru") ?? "").trim() || null;
  const kicker = String(formData.get("kicker") ?? "").trim();
  const kicker_en = String(formData.get("kicker_en") ?? "").trim() || null;
  const kicker_ru = String(formData.get("kicker_ru") ?? "").trim() || null;
  const sort_order = Number(formData.get("sort_order") ?? 0);

  if (!title) redirect("/admin/menu?error=" + encodeURIComponent("სათაური სავალდებულოა"));

  const { error } = await supabase.from("menu_sections").insert({
    title,
    title_en,
    title_ru,
    kicker,
    kicker_en,
    kicker_ru,
    sort_order,
  });

  if (error) redirect(`/admin/menu?error=${encodeURIComponent(error.message)}`);
  revalidatePath("/", "layout");
  revalidatePath("/admin/menu");
  redirect("/admin/menu?saved=1");
}

export async function updateSectionAction(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const id = String(formData.get("id") ?? "");
  const title = String(formData.get("title") ?? "").trim();
  const title_en = String(formData.get("title_en") ?? "").trim() || null;
  const title_ru = String(formData.get("title_ru") ?? "").trim() || null;
  const kicker = String(formData.get("kicker") ?? "").trim();
  const kicker_en = String(formData.get("kicker_en") ?? "").trim() || null;
  const kicker_ru = String(formData.get("kicker_ru") ?? "").trim() || null;
  const sort_order = Number(formData.get("sort_order") ?? 0);

  const { error } = await supabase
    .from("menu_sections")
    .update({
      title,
      title_en,
      title_ru,
      kicker,
      kicker_en,
      kicker_ru,
      sort_order,
    })
    .eq("id", id);

  if (error) redirect(`/admin/menu?error=${encodeURIComponent(error.message)}`);
  revalidatePath("/", "layout");
  revalidatePath("/admin/menu");
  redirect("/admin/menu?saved=1");
}

export async function deleteSectionAction(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const id = String(formData.get("id") ?? "");
  const { error } = await supabase.from("menu_sections").delete().eq("id", id);

  if (error) redirect(`/admin/menu?error=${encodeURIComponent(error.message)}`);
  revalidatePath("/menu");
  revalidatePath("/admin/menu");
  redirect("/admin/menu?saved=1");
}

export async function createItemAction(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const section_id = String(formData.get("section_id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const name_en = String(formData.get("name_en") ?? "").trim() || null;
  const name_ru = String(formData.get("name_ru") ?? "").trim() || null;
  const description = String(formData.get("description") ?? "").trim();
  const description_en =
    String(formData.get("description_en") ?? "").trim() || null;
  const description_ru =
    String(formData.get("description_ru") ?? "").trim() || null;
  const price = String(formData.get("price") ?? "").trim();
  const tag = String(formData.get("tag") ?? "").trim() || null;
  const tag_en = String(formData.get("tag_en") ?? "").trim() || null;
  const tag_ru = String(formData.get("tag_ru") ?? "").trim() || null;
  const image_url = String(formData.get("image_url") ?? "").trim() || null;
  const sort_order = Number(formData.get("sort_order") ?? 0);

  if (!section_id || !name) {
    redirect(
      "/admin/menu?error=" +
        encodeURIComponent("დასახელება და სექცია სავალდებულოა"),
    );
  }

  const { error } = await supabase.from("menu_items").insert({
    section_id,
    name,
    name_en,
    name_ru,
    description,
    description_en,
    description_ru,
    price,
    tag,
    tag_en,
    tag_ru,
    image_url,
    sort_order,
  });

  if (error) redirect(`/admin/menu?error=${encodeURIComponent(error.message)}`);
  revalidatePath("/", "layout");
  revalidatePath("/admin/menu");
  redirect("/admin/menu?saved=1");
}

export async function updateItemAction(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const id = String(formData.get("id") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const name_en = String(formData.get("name_en") ?? "").trim() || null;
  const name_ru = String(formData.get("name_ru") ?? "").trim() || null;
  const description = String(formData.get("description") ?? "").trim();
  const description_en =
    String(formData.get("description_en") ?? "").trim() || null;
  const description_ru =
    String(formData.get("description_ru") ?? "").trim() || null;
  const price = String(formData.get("price") ?? "").trim();
  const tag = String(formData.get("tag") ?? "").trim() || null;
  const tag_en = String(formData.get("tag_en") ?? "").trim() || null;
  const tag_ru = String(formData.get("tag_ru") ?? "").trim() || null;
  const image_url = String(formData.get("image_url") ?? "").trim() || null;
  const sort_order = Number(formData.get("sort_order") ?? 0);

  const { error } = await supabase
    .from("menu_items")
    .update({
      name,
      name_en,
      name_ru,
      description,
      description_en,
      description_ru,
      price,
      tag,
      tag_en,
      tag_ru,
      image_url,
      sort_order,
    })
    .eq("id", id);

  if (error) redirect(`/admin/menu?error=${encodeURIComponent(error.message)}`);
  revalidatePath("/", "layout");
  revalidatePath("/admin/menu");
  redirect("/admin/menu?saved=1");
}

export async function deleteItemAction(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const id = String(formData.get("id") ?? "");
  const { error } = await supabase.from("menu_items").delete().eq("id", id);

  if (error) redirect(`/admin/menu?error=${encodeURIComponent(error.message)}`);
  revalidatePath("/menu");
  revalidatePath("/admin/menu");
  redirect("/admin/menu?saved=1");
}

export async function updateTranslationsAction(formData: FormData) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/admin/login");

  const keys = formData.getAll("key").map(String);
  const valuesKa = formData.getAll("value_ka").map(String);
  const valuesEn = formData.getAll("value_en").map(String);
  const valuesRu = formData.getAll("value_ru").map(String);
  const rows = keys.map((key, i) => ({
    key,
    value_ka: valuesKa[i] ?? "",
    value_en: valuesEn[i] ?? "",
    value_ru: valuesRu[i] ?? "",
    value: valuesKa[i] ?? "",
    updated_at: new Date().toISOString(),
  }));

  if (rows.length === 0) {
    redirect(
      "/admin/translations?error=" + encodeURIComponent("ცარიელი ფორმა"),
    );
  }

  const { error } = await supabase.from("translations").upsert(rows, {
    onConflict: "key",
  });

  if (error) {
    redirect(
      `/admin/translations?error=${encodeURIComponent(error.message)}`,
    );
  }

  revalidatePath("/", "layout");
  revalidatePath("/admin/translations");
  redirect("/admin/translations?saved=1");
}
