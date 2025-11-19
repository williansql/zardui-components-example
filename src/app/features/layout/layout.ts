import { LayoutModule } from '@angular/cdk/layout';
import { Component, signal } from '@angular/core';
import { ZardAvatarComponent } from '@shared/components/avatar/avatar.component';
import { ZardButtonComponent } from '@shared/components/button/button.component';
import { ZardDividerComponent } from '@shared/components/divider/divider.component';
import { ZardIconComponent } from '@shared/components/icon/icon.component';
import { ZardMenuModule } from '@shared/components/menu/menu.module';
import { ZardBreadcrumbModule } from '@shared/components/sheet/sheet.module';
import { ZardSkeletonComponent } from '@shared/components/skeleton/skeleton.component';
import { ZardTooltipModule } from '@shared/components/tooltip/tooltip';
import { MenuItem } from './menu-item.interface';
import { LayoutComponent } from "@shared/components/layout/layout.component";
import { SidebarComponent, SidebarGroupComponent, SidebarGroupLabelComponent } from "@shared/components/layout/sidebar.component";
import { ContentComponent } from "@shared/components/layout/content.component";
import { ZardBreadcrumbComponent, ZardBreadcrumbItemComponent } from "@shared/components/breadcrumb/breadcrumb.component";
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-layout',
  imports: [
    LayoutModule,
    ZardButtonComponent,
    ZardBreadcrumbModule,
    ZardMenuModule,
    ZardSkeletonComponent,
    ZardTooltipModule,
    ZardDividerComponent,
    ZardAvatarComponent,
    ZardIconComponent,
    LayoutComponent,
    SidebarComponent,
    SidebarGroupComponent,
    SidebarGroupLabelComponent,
    ContentComponent,
    ZardBreadcrumbComponent,
    ZardBreadcrumbItemComponent,
    RouterOutlet,

],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {

  sidebarCollapsed = signal(false);

  mainMenuItems: MenuItem[] = [
    { icon: 'house', label: 'Inicio' },
    { icon: 'inbox', label: 'Inbox' },
  ];

  workspaceMenuItems: MenuItem[] = [
    {
      icon: 'folder',
      label: 'Projetos',
      submenu: [{ label: 'Design Andrielly Fight' }, { label: 'Mobile Mari Chan' }, { label: 'Cretino FM' }],
    },
    { icon: 'calendar', label: 'Calendário' },
    { icon: 'search', label: 'Procurar' },
  ];

  toggleSidebar() {
    this.sidebarCollapsed.update(collapsed => !collapsed);
  }

  onCollapsedChange(collapsed: boolean) {
    this.sidebarCollapsed.set(collapsed);
  }

}
