import { Item } from './../../interfaces/iItem';
import {
  Component,
  Input,
  OnChanges,
  OnInit,
  SimpleChanges,
} from '@angular/core';
import { ListaDeCompraService } from 'src/app/service/lista-de-compra.service';

@Component({
  selector: 'app-input',
  templateUrl: './input.component.html',
  styleUrls: ['./input.component.css'],
})
export class InputComponent implements OnInit, OnChanges {
  valorItem!: string;
  @Input() itemQueVaiSerEditado!: Item;
  editando = false;
  textoBtn = 'Salvar item'

  constructor(private listaService: ListaDeCompraService) {}

  ngOnChanges(changes: SimpleChanges) {
    console.log(changes['itemQueVaiSerEditado'].currentValue);

    if (!changes['itemQueVaiSerEditado'].firstChange) {
      this.editando = true
      this.textoBtn = 'Editar item'
      this.valorItem = this.itemQueVaiSerEditado?.nome;
    }
  }

  ngOnInit(): void {}

  adicionarItem() {
    this.listaService.adicionarItemNaLista(this.valorItem);
    this.limparCampo();
  }

  limparCampo() {
    this.valorItem = '';
  }

  editarItem(){
    this.listaService.editarItemDaLista(this.itemQueVaiSerEditado, this.valorItem)
    this.limparCampo();
    this.editando = false;
    this.textoBtn = "Salvar Item"
  }
}
