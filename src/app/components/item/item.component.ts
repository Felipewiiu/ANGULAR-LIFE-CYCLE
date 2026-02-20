import { Component, EventEmitter, Input, OnChanges, OnDestroy, OnInit, Output, SimpleChanges } from '@angular/core';
import { faPen, faTrash } from '@fortawesome/free-solid-svg-icons';
import { Item } from 'src/app/interfaces/iItem';

@Component({
  selector: 'app-item',
  templateUrl: './item.component.html',
  styleUrls: ['./item.component.css']
})
export class ItemComponent implements OnInit, OnChanges, OnDestroy {
  @Input() item!: Item;
  // @output para passar dados para o pai do component quan algo for alterado
  @Output() emitindoItemParaEditar = new EventEmitter()
  @Output() emitindoIdParaDeletar = new EventEmitter()

  faPen = faPen;
  faTrash = faTrash

  constructor() { }


  ngOnChanges(): void {
      console.log("onChange")
  }

  ngOnInit(): void {
    console.log("OnInit")
  }

  editarItem(){
    this.emitindoItemParaEditar.emit(this.item)
  }

  deletarItem(){
    console.log('Estão tentando me calar')
    this.emitindoIdParaDeletar.emit(this.item.id);
  }

  ngOnDestroy(){
    console.log('Conseguiram me calar')
  }

}
