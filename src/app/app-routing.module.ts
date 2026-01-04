import { NaturgyComponent } from "./shareComponents/components/naturgy/naturgy.component";
import { ReciveContractDocumentComponent } from "./logged-client/pages/contract/components/recive-contract-document/recive-contract-document.component";
import { LandpageComponent } from "./landpage/landpage.component";
import { RegisterComponent } from "./register/register.component";
import { MasterLayoutComponent } from "./logged-client/master-layout/master-layout.component";
import { NgModule } from "@angular/core";
import { Routes, RouterModule } from "@angular/router";
import { AuthGuard } from "./services/security/auth.guard";
import { PanelSegmentedComponent } from "./register/panel-segmented/panel-segmented.component";

const routes: Routes = [
  {
    path: "",
    /*     redirectTo: 'register',
        pathMatch: 'full' */
    component: LandpageComponent,
  },
  {
    path: "register",
    component: RegisterComponent,
  },
  {
    path: "naturgy",
    component: NaturgyComponent,
  },
  {
    path: "register/:id",
    component: RegisterComponent,
  },
  {
    path: "register/service/:origin",
    component: RegisterComponent,
  },
  {
    path: "register/:id/:recovery",
    component: RegisterComponent,
  },
  {
    path: "recive-contract-document/:id/:cod",
    component: ReciveContractDocumentComponent,
  },
  {
    path: "logged-pre-register",
    component: MasterLayoutComponent,
    loadChildren: () =>
      import("./logged-client/pages/pages.module").then((m) => m.PagesModule),
    canActivate: [AuthGuard],
  },
  {
    path: "logged-register",
    component: MasterLayoutComponent,
    loadChildren: () =>
      import("./logged-client/pages/pages.module").then((m) => m.PagesModule),
    canActivate: [AuthGuard],
  },
  {
    path: "logged-promise",
    component: MasterLayoutComponent,
    loadChildren: () =>
      import("./logged-client/pages/pages.module").then((m) => m.PagesModule),
    canActivate: [AuthGuard],
  },
  {
    path: "logged-certificates",
    component: MasterLayoutComponent,
    loadChildren: () =>
      import("./logged-client/pages/pages.module").then((m) => m.PagesModule),
    canActivate: [AuthGuard],
  },
  {
    path: "logged-itbi",
    component: MasterLayoutComponent,
    loadChildren: () =>
      import("./logged-client/pages/pages.module").then((m) => m.PagesModule),
    canActivate: [AuthGuard],
  },
  {
    path: "logged-contract",
    component: MasterLayoutComponent,
    loadChildren: () =>
      import("./logged-client/pages/pages.module").then((m) => m.PagesModule),
    canActivate: [AuthGuard],
  },
  {
    path: "logged-rgi",
    component: MasterLayoutComponent,
    loadChildren: () =>
      import("./logged-client/pages/pages.module").then((m) => m.PagesModule),
    canActivate: [AuthGuard],
  },
  {
    path: "historic",
    component: MasterLayoutComponent,
    loadChildren: () =>
      import("./logged-client/pages/pages.module").then((m) => m.PagesModule),
    canActivate: [AuthGuard],
  },
  {
    path: "logged-iptu",
    component: MasterLayoutComponent,
    loadChildren: () =>
      import("./logged-client/pages/pages.module").then((m) => m.PagesModule),
    canActivate: [AuthGuard],
  },
  {
    path: "logged-mud-tit",
    component: MasterLayoutComponent,
    loadChildren: () =>
      import("./logged-client/pages/pages.module").then((m) => m.PagesModule),
    canActivate: [AuthGuard],
  },
  {
    path: "panel",
    component: MasterLayoutComponent,
    loadChildren: () =>
      import("./logged-client/pages/panel/panel.module").then(
        (m) => m.PanelModule
      ),
  },
  {
    path: "panel/:origin",
    component: PanelSegmentedComponent,
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { onSameUrlNavigation: "reload" })],
  exports: [RouterModule],
  providers: [],
})
export class AppRoutingModule {}
