import { NgModule } from '@angular/core';
import { Routes } from '@angular/router';
import { NativeScriptRouterModule } from '@nativescript/angular';

const routes: Routes = [
  { path: '', redirectTo: '/tasks/inicio', pathMatch: 'full' },
  { path: 'home', loadChildren: () => import('./home/home.module').then((m) => m.HomeModule) },
  { path: 'browse', loadChildren: () => import('./browse/browse.module').then((m) => m.BrowseModule) },
  {
    path: 'search',
    loadChildren: () => import('./features/search/search.module').then((m) => m.SearchModule),
  },
  { path: 'featured', loadChildren: () => import('./featured/featured.module').then((m) => m.FeaturedModule) },
  {
    path: 'tasks',
    loadChildren: () => import('./features/tasks/tasks.module').then((m) => m.TasksModule),
  },
  { path: 'products', loadChildren: () => import('./products/products.module').then((m) => m.ProductsModule) },
  { path: 'library', loadChildren: () => import('./library/library.module').then((m) => m.LibraryModule) },
  { path: 'favorites', loadChildren: () => import('./favorites/favorites.module').then((m) => m.FavoritesModule) },
  { path: 'firebase', loadChildren: () => import('./firebase/firebase.module').then((m) => m.FirebaseModule) },
  { path: 'native-features', loadChildren: () => import('./native-features/native-features.module').then((m) => m.NativeFeaturesModule) },
  { path: 'settings', loadChildren: () => import('./settings/settings.module').then((m) => m.SettingsModule) },
];

@NgModule({
  imports: [NativeScriptRouterModule.forRoot(routes)],
  exports: [NativeScriptRouterModule],
})
export class AppRoutingModule {}
