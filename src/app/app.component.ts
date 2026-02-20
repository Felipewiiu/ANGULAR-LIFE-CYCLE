import { Component, DoCheck, OnInit } from '@angular/core';
import { Item } from './interfaces/iItem';
import { ListaDeCompraService } from './service/lista-de-compra.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, DoCheck {
  title = 'app-lista-de-compras';
  listaDeCompra! : Array<Item>
  itemParaSerEditado! : Item;

  constructor(private listaService: ListaDeCompraService) { }

  ngDoCheck(): void {
    console.log('Docheck foi chamado.')
    this.listaService.atualizarLocalStorage()
  }

  ngOnInit(): void {
   this.listaDeCompra = this.listaService.getListaDeCompra();
   console.log(this.listaDeCompra);
  }

  editarItem(item : Item){
      // Essa informação vem do app-component pai dos componentes
      this.itemParaSerEditado = item;
  }

  deletarItem(id : number){
    const index = this.listaDeCompra.findIndex((item) => item.id === id )

    this.listaDeCompra.splice(index, 1)
  }
}
