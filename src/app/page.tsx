"use client";

import { useState, useCallback, useEffect } from "react";
import Link from "next/link";
import MapContainer from "@/components/map/MapContainer";
import PlaceSearch from "@/components/PlaceSearch";
import StopList from "@/components/StopList";
import StopEditor from "@/components/StopEditor";
import PhotoUploader from "@/components/PhotoUploader";
import MarkdownEditor from "@/components/MarkdownEditor";
import ExportPanel from "@/components/ExportPanel";
import { fetchRoute, getKakaoRouteUrl } from "@/lib/api";
import type { RouteStop, RouteSegment, PhotoMarker, Journey, TransportMode } from "@/types";

type AddMode = "origin" | "waypoint" | "destination";
type SidebarTab = "route" | "journal" | "journeys";

const STORAGE_KEY = "travel-journeys";

function loadJourneys(): Journey[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return parsed.map((j: any) => ({
      ...j,
      photos: j.photos ?? [],
      stops: (j.stops ?? []).map((s: any) => ({
        ...s,
        photos: s.photos ?? [],
        content: s.content ?? "",
      })),
      content: j.content ?? "",
      transportMode: j.transportMode ?? "car",
      route: j.route ?? null,
    }));
  } catch {
    return [];
  }
}

function saveJourneys(journeys: Journey[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(journeys));
}

function createJourney(title?: string): Journey {
  return {
    id: crypto.randomUUID(),
    title: title || "새 여정",
    stops: [],
    content: "",
    route: null,
    transportMode: "car",
    photos: [],
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}

export default function Home() {
  const [journeys, setJourneys] = useState<Journey[]>([]);
  const [activeJourneyId, setActiveJourneyId] = useState<string | null>(null);
  const [addMode, setAddMode] = useState<AddMode>("waypoint");
  const [sidebarTab, setSidebarTab] = useState<SidebarTab>("route");
  const [selectedStopId, setSelectedStopId] = useState<string | null>(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [drawing, setDrawing] = useState(false);

  useEffect(() => {
    const loaded = loadJourneys();
    if (loaded.length > 0) {
      setJourneys(loaded);
      setActiveJourneyId(loaded[0].id);
    } else {
      const j = createJourney();
      setJourneys([j]);
      setActiveJourneyId(j.id);
    }

    syncFromDb();
  }, []);

  async function syncFromDb() {
    try {
      const res = await fetch("/api/journeys");
      if (!res.ok) return;
      const { journeys: dbJourneys } = await res.json();
      if (!dbJourneys || dbJourneys.length === 0) return;

      const local = loadJourneys();
      const localMap = new Map(local.map((j) => [j.id, j]));
      const merged: Journey[] = [];

      for (const dbJ of dbJourneys) {
        const localJ = localMap.get(dbJ.id);
        if (!localJ) {
          merged.push(migrateJourney(dbJ));
        } else {
          const dbTime = new Date(dbJ.updatedAt || dbJ._dbUpdatedAt || 0).getTime();
          const localTime = new Date(localJ.updatedAt).getTime();
          merged.push(dbTime > localTime ? migrateJourney(dbJ) : localJ);
          localMap.delete(dbJ.id);
        }
      }

      for (const localJ of localMap.values()) {
        merged.push(localJ);
      }

      if (merged.length === 0) {
        const j = createJourney();
        merged.push(j);
      }

      merged.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());

      setJourneys(merged);
      setActiveJourneyId((prev) => prev ?? merged[0].id);
      saveJourneys(merged);
    } catch {}
  }

  function migrateJourney(j: any): Journey {
    return {
      ...j,
      photos: j.photos ?? [],
      stops: (j.stops ?? []).map((s: any) => ({
        ...s,
        photos: s.photos ?? [],
        content: s.content ?? "",
      })),
      content: j.content ?? "",
      transportMode: j.transportMode ?? "car",
      route: j.route ?? null,
    };
  }

  useEffect(() => {
    if (journeys.length > 0) {
      saveJourneys(journeys);
      syncToDb(journeys);
    }
  }, [journeys]);

  async function syncToDb(journeysToSync: Journey[]) {
    try {
      await fetch("/api/journeys", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ journeys: journeysToSync }),
      });
    } catch {}
  }

  const activeJourney = journeys.find((j) => j.id === activeJourneyId) ?? null;
  const selectedStop = activeJourney?.stops.find((s) => s.id === selectedStopId) ?? null;
  const route = activeJourney?.route ?? null;
  const transportMode = activeJourney?.transportMode ?? "car";
  const unassignedPhotos: PhotoMarker[] = (() => {
    if (!activeJourney) return [];
    const stopPhotoIds = new Set(activeJourney.stops.flatMap((s) => s.photos.map((p) => p.id)));
    return activeJourney.photos.filter((p) => !stopPhotoIds.has(p.id));
  })();

  const updateJourney = useCallback((updated: Journey) => {
    setJourneys((prev) =>
      prev.map((j) => (j.id === updated.id ? { ...updated, updatedAt: new Date() } : j))
    );
  }, []);

  const handleNewJourney = useCallback(() => {
    const j = createJourney();
    setJourneys((prev) => [j, ...prev]);
    setActiveJourneyId(j.id);
    setSelectedStopId(null);
    setSidebarTab("route");
    setMobileMenu(true);
  }, []);

  const handleDeleteJourney = useCallback(
    (id: string) => {
      setJourneys((prev) => {
        const next = prev.filter((j) => j.id !== id);
        if (activeJourneyId === id) {
          if (next.length > 0) {
            setActiveJourneyId(next[0].id);
          } else {
            const j = createJourney();
            next.push(j);
            setActiveJourneyId(j.id);
          }
          setSelectedStopId(null);
        }
        saveJourneys(next);
        fetch(`/api/journeys?id=${id}`, { method: "DELETE" }).catch(() => {});
        return next;
      });
    },
    [activeJourneyId]
  );

  const handleSelectJourney = useCallback((id: string) => {
    setActiveJourneyId(id);
    setSelectedStopId(null);
    setSidebarTab("route");
    setMobileMenu(true);
  }, []);

  const handleTitleChange = useCallback(
    (title: string) => {
      if (!activeJourney) return;
      updateJourney({ ...activeJourney, title });
    },
    [activeJourney, updateJourney]
  );

  const handleContentChange = useCallback(
    (content: string) => {
      if (!activeJourney) return;
      updateJourney({ ...activeJourney, content });
    },
    [activeJourney, updateJourney]
  );

  const setTransportMode = useCallback(
    (mode: TransportMode) => {
      if (!activeJourney) return;
      updateJourney({ ...activeJourney, transportMode: mode });
    },
    [activeJourney, updateJourney]
  );

  const addStop = useCallback(
    (stop: RouteStop) => {
      if (!activeJourney) return;
      const updated = {
        ...activeJourney,
        stops: [...activeJourney.stops, { ...stop, order: activeJourney.stops.length }],
        updatedAt: new Date(),
      };
      updateJourney(updated);
    },
    [activeJourney, updateJourney]
  );

  const removeStop = useCallback(
    (id: string) => {
      if (!activeJourney) return;
      const updated = {
        ...activeJourney,
        stops: activeJourney.stops.filter((s) => s.id !== id).map((s, i) => ({ ...s, order: i })),
        route: null,
        updatedAt: new Date(),
      };
      updateJourney(updated);
      setSelectedStopId((prev) => (prev === id ? null : prev));
    },
    [activeJourney, updateJourney]
  );

  const reorderStops = useCallback(
    (from: number, to: number) => {
      if (!activeJourney) return;
      const arr = [...activeJourney.stops];
      const [moved] = arr.splice(from, 1);
      arr.splice(to, 0, moved);
      const updated = {
        ...activeJourney,
        stops: arr.map((s, i) => ({ ...s, order: i })),
        route: null,
        updatedAt: new Date(),
      };
      updateJourney(updated);
    },
    [activeJourney, updateJourney]
  );

  const updateStop = useCallback(
    (updatedStop: RouteStop) => {
      if (!activeJourney) return;
      updateJourney({
        ...activeJourney,
        stops: activeJourney.stops.map((s) => (s.id === updatedStop.id ? updatedStop : s)),
      });
    },
    [activeJourney, updateJourney]
  );

  const addPhotosToStop = useCallback(
    (photos: PhotoMarker[]) => {
      if (!activeJourney) return;
      if (!selectedStopId) return;
      updateJourney({
        ...activeJourney,
        photos: [...activeJourney.photos, ...photos],
        stops: activeJourney.stops.map((s) =>
          s.id === selectedStopId ? { ...s, photos: [...s.photos, ...photos] } : s
        ),
      });
    },
    [activeJourney, selectedStopId, updateJourney]
  );

  const addPhotosToJourney = useCallback(
    (photos: PhotoMarker[]) => {
      if (!activeJourney) return;
      updateJourney({ ...activeJourney, photos: [...activeJourney.photos, ...photos] });
    },
    [activeJourney, updateJourney]
  );

  const removePhotoFromJourney = useCallback(
    (photoId: string) => {
      if (!activeJourney) return;
      updateJourney({
        ...activeJourney,
        photos: activeJourney.photos.filter((p) => p.id !== photoId),
        stops: activeJourney.stops.map((s) => ({
          ...s,
          photos: s.photos.filter((p) => p.id !== photoId),
        })),
      });
    },
    [activeJourney, updateJourney]
  );

  const removePhotoFromStop = useCallback(
    (photoId: string) => {
      if (!activeJourney) return;
      updateJourney({
        ...activeJourney,
        photos: activeJourney.photos.filter((p) => p.id !== photoId),
        stops: activeJourney.stops.map((s) => ({
          ...s,
          photos: s.photos.filter((p) => p.id !== photoId),
        })),
      });
    },
    [activeJourney, updateJourney]
  );

  const handleDrawRoute = useCallback(async () => {
    if (!activeJourney || activeJourney.stops.length < 2) return;
    setDrawing(true);
    try {
      const points = activeJourney.stops.map((s) => s.position);
      const result = await fetchRoute(points, activeJourney.transportMode);
      updateJourney({ ...activeJourney, route: result, updatedAt: new Date() });
    } finally {
      setDrawing(false);
    }
  }, [activeJourney, updateJourney]);

  const handleStopClick = useCallback((id: string) => {
    setSelectedStopId(id);
    setSidebarTab("journal");
    setMobileMenu(true);
  }, []);

  const stops = activeJourney?.stops ?? [];

  return (
    <div className="flex h-[100dvh] flex-col bg-gray-100">
      <header className="flex items-center gap-2 border-b bg-white px-3 py-2 shadow-sm shrink-0 md:gap-4 md:px-4">
        <h1 className="text-base font-bold text-gray-800 shrink-0 md:text-lg">Riding Maps</h1>
        <Link href="/webtoon" className="shrink-0 text-xs font-medium text-fuchsia-700">
          밤의 여자
        </Link>
        {activeJourney && (
          <input
            type="text"
            value={activeJourney.title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="여정 제목"
            className="flex-1 rounded-md border border-gray-200 px-3 py-1.5 text-sm focus:border-yellow-400 focus:outline-none min-w-0"
          />
        )}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="md:hidden rounded-md bg-gray-100 px-3 py-1.5 text-sm font-medium text-gray-700"
        >
          {mobileMenu ? "지도" : "메뉴"}
        </button>
      </header>

      <div className="flex flex-1 overflow-hidden relative">
        <div className="flex-1 relative">
          <MapContainer
            stops={stops}
            route={route}
            unassignedPhotos={unassignedPhotos}
            transportMode={transportMode}
            onStopClick={handleStopClick}
          />
        </div>

        <aside
          className={`flex flex-col border-l bg-white transition-all duration-300
            w-full absolute inset-y-0 right-0 z-20 md:static md:w-96
            ${mobileMenu ? "translate-x-0" : "translate-x-full md:translate-x-0"}
          `}
        >
          <button
            onClick={() => setMobileMenu(false)}
            className="md:hidden self-end px-3 py-2 text-sm text-gray-400"
          >
            닫기 ✕
          </button>

          <div className="flex border-b shrink-0">
            {(["route", "journal", "journeys"] as const).map((tab) => {
              const labels = { route: "경로", journal: "글쓰기", journeys: "여정" };
              return (
                <button
                  key={tab}
                  onClick={() => setSidebarTab(tab)}
                  className={`flex-1 px-3 py-3 text-sm font-semibold md:text-xs md:py-2.5 ${
                    sidebarTab === tab
                      ? "border-b-2 border-yellow-500 text-yellow-600"
                      : "text-gray-400"
                  }`}
                >
                  {labels[tab]}
                </button>
              );
            })}
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {sidebarTab === "route" && (
              <>
                <div className="flex gap-1">
                  <button
                    onClick={() => setAddMode("origin")}
                    className={`flex-1 rounded-lg py-2 text-sm font-semibold ${
                      addMode === "origin" ? "bg-green-600 text-white" : "bg-green-50 text-green-700"
                    }`}
                  >
                    출발지
                  </button>
                  <button
                    onClick={() => setAddMode("waypoint")}
                    className={`flex-1 rounded-lg py-2 text-sm font-semibold ${
                      addMode === "waypoint" ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-700"
                    }`}
                  >
                    경유지
                  </button>
                  <button
                    onClick={() => setAddMode("destination")}
                    className={`flex-1 rounded-lg py-2 text-sm font-semibold ${
                      addMode === "destination" ? "bg-red-600 text-white" : "bg-red-50 text-red-700"
                    }`}
                  >
                    도착지
                  </button>
                </div>
                <PlaceSearch onPlaceSelect={addStop} stopType={addMode} />
                <StopList
                  stops={stops}
                  onRemove={removeStop}
                  onReorder={reorderStops}
                  onSelect={(s) => {
                    setSelectedStopId(s.id);
                    setSidebarTab("journal");
                  }}
                  selectedId={selectedStopId}
                />
                {stops.length >= 2 && (
                  <>
                    <div className="grid grid-cols-4 gap-1">
                      {([
                        { mode: "car" as const, label: "자동차", icon: "🚗" },
                        { mode: "walk" as const, label: "도보", icon: "🚶" },
                        { mode: "bicycle" as const, label: "자전거", icon: "🚴" },
                        { mode: "traffic" as const, label: "대중교통", icon: "🚌" },
                      ]).map(({ mode, label, icon }) => (
                        <button
                          key={mode}
                          onClick={() => setTransportMode(mode)}
                          className={`rounded-lg py-2.5 text-sm font-semibold transition-colors ${
                            transportMode === mode
                              ? "bg-blue-600 text-white"
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {icon} {label}
                        </button>
                      ))}
                    </div>
                    <button
                      onClick={handleDrawRoute}
                      disabled={drawing}
                      className="w-full rounded-lg bg-blue-600 py-3 text-base font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                      {drawing ? "경로 계산 중..." : "경로 그리기"}
                    </button>
                  </>
                )}
                {route && (
                  <div className="rounded-lg bg-gray-50 p-4 text-sm text-gray-600 space-y-2">
                    <p>
                      총 거리:{" "}
                      {route.distance >= 1000
                        ? `${(route.distance / 1000).toFixed(1)} km`
                        : `${Math.round(route.distance)} m`}
                    </p>
                    <p>
                      예상 시간:{" "}
                      {route.duration >= 3600
                        ? `${Math.floor(route.duration / 3600)}시간 ${Math.floor((route.duration % 3600) / 60)}분`
                        : `${Math.floor(route.duration / 60)}분`}
                    </p>
                    {activeJourney && activeJourney.stops.length >= 2 && (
                      <a
                        href={getKakaoRouteUrl(activeJourney.stops, transportMode)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block rounded-lg bg-yellow-500 px-4 py-2 text-sm font-semibold text-white hover:bg-yellow-600"
                      >
                        카카오맵에서 상세 경로 보기
                      </a>
                    )}
                  </div>
                )}
                <PhotoUploader onPhotosExtracted={addPhotosToJourney} />
                {activeJourney && activeJourney.photos.length > 0 && (
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-gray-500">
                      사진 ({activeJourney.photos.length}장)
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {activeJourney.photos.map((photo) => (
                        <div key={photo.id} className="group relative">
                          <img
                            src={photo.thumbnail}
                            alt={photo.fileName}
                            className="h-20 w-full rounded-md object-cover"
                          />
                          <button
                            onClick={() => removePhotoFromJourney(photo.id)}
                            className="absolute right-1 top-1 flex h-5 w-5 items-center justify-center rounded-full bg-black/50 text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            ×
                          </button>
                          <p className="mt-0.5 truncate text-[10px] text-gray-400">{photo.fileName}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

            {sidebarTab === "journal" && (
              <>
                {selectedStop ? (
                  <StopEditor
                    key={selectedStop.id}
                    stop={selectedStop}
                    onUpdate={updateStop}
                    onAddPhotos={addPhotosToStop}
                    onRemovePhoto={removePhotoFromStop}
                  />
                ) : (
                  <div className="space-y-4">
                    <p className="text-sm text-gray-400">
                      정지를 선택하면 개별 메모를 작성할 수 있습니다.
                    </p>
                    {activeJourney && (
                      <div>
                        <label className="mb-2 block text-sm font-medium text-gray-500">
                          전체 여정 메모
                        </label>
                        <MarkdownEditor
                          value={activeJourney.content}
                          onChange={handleContentChange}
                          placeholder="여행에 대한 전반적인 글을 작성하세요..."
                          minRows={8}
                        />
                      </div>
                    )}
                  </div>
                )}
              </>
            )}

            {sidebarTab === "journeys" && (
              <>
                <button
                  onClick={handleNewJourney}
                  className="w-full rounded-lg bg-yellow-500 py-3 text-base font-semibold text-white hover:bg-yellow-600"
                >
                  + 새 여정 만들기
                </button>
                <ul className="space-y-3">
                  {journeys.map((j) => (
                    <li
                      key={j.id}
                      onClick={() => handleSelectJourney(j.id)}
                      className={`rounded-lg border-2 p-4 cursor-pointer transition-all ${
                        j.id === activeJourneyId
                          ? "border-yellow-400 bg-yellow-50"
                          : "border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1 min-w-0">
                          <input
                            type="text"
                            value={j.title}
                            onChange={(e) => {
                              e.stopPropagation();
                              updateJourney({ ...j, title: e.target.value });
                            }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full text-base font-semibold text-gray-800 bg-transparent border-b border-transparent hover:border-gray-300 focus:border-yellow-400 focus:outline-none truncate"
                          />
                          <p className="mt-1 text-sm text-gray-400">
                            {j.stops.length}개 정지 | {j.photos.length}장 사진 | {new Date(j.createdAt).toLocaleDateString("ko-KR")}
                            {j.route && " | 경로 있음"}
                          </p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteJourney(j.id);
                          }}
                          className="ml-3 text-sm text-gray-300 hover:text-red-500"
                        >
                          삭제
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          {activeJourney && (
            <div className="border-t p-4 shrink-0">
              <ExportPanel journal={activeJourney} />
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
