import { Routes } from '@angular/router';

export const heuristicaRoutes: Routes = [
  // H1 — Visibilidad del estado del sistema
  {
    path: 'visibilidad-estado-sistema',
    loadComponent: () =>
      import('./estado-sistema.component/estado-sistema.component')
        .then(m => m.EstadoSistemaComponent)
  },

  // H2 — Temporal, hasta crear el componente real
  {
    path: 'correspondencia-mundo-real',
    loadComponent: () =>
      import('./mundo-real.component/mundo-real.component')
        .then(m => m.MundoRealComponent)
  },

  // H3
  {
    path: 'control-libertad-usuario',
    loadComponent: () =>
      import('./control-libertad.component/control-libertad.component')
        .then(m => m.ControlLibertadComponent)
  },

  // H4
  {
    path: 'consistencia-estandares',
    loadComponent: () =>
      import('./consistencia-estandares.component/consistencia-estandares.component')
        .then(m => m.ConsistenciaEstandaresComponent)
  },

  // H5
  {
    path: 'prevencion-errores',
    loadComponent: () =>
      import('./prevencion-errores.component/prevencion-errores.component')
        .then(m => m.PrevencionErroresComponent)
  },

  // H6
  {
    path: 'reconocimiento-recordar',
    loadComponent: () =>
      import('./reconocimiento-recordar.component/reconocimiento-recordar.component')
        .then(m => m.ReconocimientoRecordarComponent)
  },

  // H7
  {
    path: 'flexibilidad-eficiencia',
    loadComponent: () =>
      import('./flexibilidad-eficiencia.component/flexibilidad-eficiencia.component')
        .then(m => m.FlexibilidadComponent)
  },

  // H8
  {
    path: 'diseno-estetico-minimalista',
    loadComponent: () =>
      import('./diseno-estetico-minimalista.component/diseno-estetico-minimalista.component')
        .then(m => m.MinimalismoComponent)
  },

  // H9
  {
    path: 'ayuda-reconocer-errores',
    loadComponent: () =>
      import('./errores-recuperacion.component/errores-recuperacion.component')
        .then(m => m.ErroresComponent)
  },

  // H10
  {
    path: 'ayuda-documentacion',
    loadComponent: () =>
      import('./ayuda-documentacion.component/ayuda-documentacion.component')
        .then(m => m.AyudaComponent)
  },

  // rutas numéricas
  { path: '1', redirectTo: 'visibilidad-estado-sistema' },
  { path: '2', redirectTo: 'correspondencia-mundo-real' },
  { path: '3', redirectTo: 'control-libertad-usuario' },
  { path: '4', redirectTo: 'consistencia-estandares' },
  { path: '5', redirectTo: 'prevencion-errores' },
  { path: '6', redirectTo: 'reconocimiento-recordar' },
  { path: '7', redirectTo: 'flexibilidad-eficiencia' },
  { path: '8', redirectTo: 'diseno-estetico-minimalista' },
  { path: '9', redirectTo: 'ayuda-reconocer-errores' },
  { path: '10', redirectTo: 'ayuda-documentacion' },

  // Default
  { path: '', redirectTo: 'visibilidad-estado-sistema', pathMatch: 'full' },

  // Wildcard
  { path: '**', redirectTo: 'visibilidad-estado-sistema' }
];
