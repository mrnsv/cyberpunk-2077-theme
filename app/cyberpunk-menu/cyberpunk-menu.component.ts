import { Component } from '@angular/core';

@Component({
  selector: 'app-cyberpunk-menu',
  templateUrl: './cyberpunk-menu.component.html',
  styleUrls: ['./cyberpunk-menu.component.css']
})
export class CyberpunkMenuComponent {
  topCards = [
    { title: 'Netrunner Shards', percent: 90 },
    { title: 'Samurai Emblem', percent: 60 },
    { title: 'Skull Token', percent: 40 }
  ];

  centerNav = [
    { label: 'Crafting', icon: this.craftIcon },
    { label: 'Inventory', icon: this.inventoryIcon },
    { label: 'Map', icon: this.mapIcon },
    { label: 'Character', icon: this.charIcon }
  ];

  menuItems = [
    { label: 'Messages', icon: this.messageIcon },
    { label: 'Journal', icon: this.journalIcon },
    { label: 'Shards', icon: this.shardsIcon },
    { label: 'Tarot', icon: this.tarotIcon },
    { label: 'Database', icon: this.databaseIcon }
  ];

  // SVGs
  messageIcon = `<svg width='18' height='18' ...></svg>`;
  journalIcon = `<svg width='18' height='18' ...></svg>`;
  shardsIcon = `<svg width='18' height='18' ...></svg>`;
  tarotIcon = `<svg width='18' height='18' ...></svg>`;
  databaseIcon = `<svg width='18' height='18' ...></svg>`;
  craftIcon = `<svg width='32' height='32' ...></svg>`;
  inventoryIcon = `<svg width='32' height='32' ...></svg>`;
  mapIcon = `<svg width='32' height='32' ...></svg>`;
  charIcon = `<svg width='32' height='32' ...></svg>`;
}
