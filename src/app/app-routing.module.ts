import { NgModule } from '@angular/core'
import { Routes } from '@angular/router'
import { NativeScriptRouterModule } from '@nativescript/angular'

const routes: Routes = [
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full',
  },
  {
    path: 'home',
    loadChildren: () =>
      import('~/app/home/home.module').then(
        (m) => m.HomeModule,
      ),
  },
  {
    path: 'browse',
    loadChildren: () =>
      import('~/app/browse/browse.module').then(
        (m) => m.BrowseModule,
      ),
  },
  {
    path: 'featured',
    loadChildren: () =>
      import('~/app/featured/featured.module').then(
        (m) => m.FeaturedModule,
      ),
  },
  {
    path: 'search',
    loadChildren: () =>
      import('~/app/search/search.module').then(
        (m) => m.SearchModule,
      ),
  },
  {
    path: 'settings',
    loadChildren: () =>
      import('~/app/settings/settings.module').then(
        (m) => m.SettingsModule,
      ),
  },
  {
    path: 'tasks',
    loadChildren: () =>
      import('~/app/tasks/tasks.module').then(
        (m) => m.TasksModule,
      ),
  },
  {
    path: 'products',
    loadChildren: () =>
      import('~/app/products/products.module').then(
        (m) => m.ProductsModule,
      ),
  },
  {
    path: 'library',
    loadChildren: () =>
      import('~/app/library/library.module').then(
        (m) => m.LibraryModule,
      ),
  },
  {
    path: 'favorites',
    loadChildren: () =>
      import('~/app/favorites/favorites.module').then(
        (m) => m.FavoritesModule,
      ),
  },
  {
    path: 'firebase',
    loadChildren: () =>
      import('~/app/firebase/firebase.module').then(
        (m) => m.FirebaseModule,
      ),
  },
  {
    path: 'native-features',
    loadChildren: () =>
      import('~/app/native-features/native-features.module').then(
        (m) => m.NativeFeaturesModule,
      ),
  },
]

@NgModule({
  imports: [
    NativeScriptRouterModule.forRoot(routes),
  ],
  exports: [
    NativeScriptRouterModule,
  ],
})
export class AppRoutingModule {}
