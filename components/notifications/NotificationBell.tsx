"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Bell } from "lucide-react";
import {
  getMyNotifications,
  getUnreadCount,
  markAllAsRead,
  markAsRead,
} from "@/app/actions/notifications";
import { AppIcon } from "@/components/shared/Icon";

export interface NotificationItem {
  id: string;
  tipo: string;
  titulo: string;
  mensaje: string;
  enlace: string | null;
  leida: boolean;
  creadoEn: string | Date;
}

function formatRelativeTime(dateInput: string | Date): string {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  const now = new Date();
  const diffInSeconds = Math.max(0, Math.floor((now.getTime() - date.getTime()) / 1000));

  if (diffInSeconds < 60) return "Hace un momento";
  const diffInMinutes = Math.floor(diffInSeconds / 60);
  if (diffInMinutes < 60) return `Hace ${diffInMinutes} min`;
  const diffInHours = Math.floor(diffInMinutes / 60);
  if (diffInHours < 24) return `Hace ${diffInHours} h`;
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) return `Hace ${diffInDays} d`;
  return date.toLocaleDateString("es-AR", { day: "numeric", month: "short" });
}

export function NotificationBell() {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Carga inicial de conteo de no leídas
  useEffect(() => {
    let mounted = true;
    async function loadInitialCount() {
      try {
        const res = await getUnreadCount();
        if (mounted && res.success && typeof res.count === "number") {
          setUnreadCount(res.count);
        }
      } catch {
        // Silenciar errores de polling inicial
      }
    }
    loadInitialCount();
    return () => {
      mounted = false;
    };
  }, []);

  // Cargar lista al abrir el dropdown
  const loadNotifications = async () => {
    setLoading(true);
    setLoadError(false);
    try {
      const res = await getMyNotifications(10);
      if (res.success && res.data) {
        setNotifications(res.data as NotificationItem[]);
        const unread = (res.data as NotificationItem[]).filter((n) => !n.leida).length;
        setUnreadCount(unread);
      } else {
        setLoadError(true);
      }
    } catch {
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = () => {
    const nextState = !isOpen;
    setIsOpen(nextState);
    if (nextState) {
      loadNotifications();
    }
  };

  // Cerrar al clickear afuera o presionar Escape
  useEffect(() => {
    if (!isOpen) return;

    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const handleNotificationClick = async (notif: NotificationItem) => {
    if (!notif.leida) {
      // Optimistic update
      setNotifications((prev) =>
        prev.map((n) => (n.id === notif.id ? { ...n, leida: true } : n))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));
      try {
        await markAsRead(notif.id);
      } catch {
        // Error silencioso, optimista preservado
      }
    }

    setIsOpen(false);

    if (notif.enlace) {
      router.push(notif.enlace);
    }
  };

  const handleMarkAllAsRead = async () => {
    if (unreadCount === 0) return;

    // Optimistic update
    setNotifications((prev) => prev.map((n) => ({ ...n, leida: true })));
    setUnreadCount(0);

    try {
      await markAllAsRead();
    } catch {
      // Revert si falló
      loadNotifications();
    }
  };

  return (
    <div className="relative" ref={containerRef}>
      <button
        ref={triggerRef}
        type="button"
        onClick={handleToggle}
        aria-label={
          unreadCount > 0
            ? `Notificaciones (${unreadCount} no leídas)`
            : "Notificaciones"
        }
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        className="relative inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm text-muted-foreground transition-colors hover:bg-surface-hover hover:text-foreground focus-visible:ring-2 focus-visible:ring-focus-ring"
      >
        <AppIcon icon={Bell} size="md" />

        {unreadCount > 0 && (
          <span className="absolute top-0.5 right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary-action px-1 text-xs font-bold leading-none text-foreground">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-label="Panel de notificaciones"
          className="fixed inset-x-4 top-[4.5rem] z-50 overflow-hidden rounded-sm border border-border-subtle bg-surface-elevated shadow-[var(--shadow-popover)] sm:absolute sm:inset-x-auto sm:top-auto sm:right-0 sm:mt-2 sm:w-[min(24rem,calc(100vw-2rem))]"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border-subtle bg-surface px-4 py-3">
            <h2 className="text-sm font-semibold text-foreground">Notificaciones</h2>
            {unreadCount > 0 && (
              <button
                type="button"
                onClick={handleMarkAllAsRead}
                className="min-h-11 text-xs font-medium text-signal-red transition-colors hover:text-signal-red-hover focus-visible:underline"
              >
                Marcar todas como leídas
              </button>
            )}
          </div>

          {/* List */}
          <div className="max-h-80 divide-y divide-border-subtle overflow-y-auto">
            {loading && notifications.length === 0 ? (
              <div className="py-8 text-center text-xs text-muted-foreground">
                Cargando notificaciones...
              </div>
            ) : loadError ? (
              <div className="space-y-3 px-4 py-6 text-center">
                <p className="text-xs text-muted-foreground">No pudimos cargar tus notificaciones.</p>
                <button type="button" onClick={loadNotifications} className="min-h-11 rounded-sm px-3 text-xs font-semibold text-signal-red hover:bg-surface-hover">
                  Intentar nuevamente
                </button>
              </div>
            ) : notifications.length === 0 ? (
              <div className="py-8 text-center text-xs text-muted-foreground">
                No tenés notificaciones
              </div>
            ) : (
              notifications.map((notif) => (
                <button
                  key={notif.id}
                  type="button"
                  onClick={() => handleNotificationClick(notif)}
                  className={`flex min-h-11 w-full items-start gap-3 p-3.5 text-left transition-colors hover:bg-surface-hover focus-visible:bg-surface-hover ${
                    notif.leida ? "bg-transparent text-muted-foreground" : "bg-surface text-foreground"
                  }`}
                >
                  <div className="pt-1 shrink-0">
                    <span
                      className={`block h-2 w-2 rounded-full ${
                        notif.leida ? "bg-transparent" : "bg-signal-red"
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <p className={`truncate text-xs font-semibold ${notif.leida ? "text-muted-foreground" : "text-foreground"}`}>
                        {notif.titulo}
                      </p>
                      <span className="shrink-0 text-xs text-muted-foreground">
                        {formatRelativeTime(notif.creadoEn)}
                      </span>
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {notif.mensaje}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}

