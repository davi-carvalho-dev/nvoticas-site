from typing import Annotated
import logging
from fastapi import APIRouter, Depends, Form, HTTPException
from sqlalchemy.exc import	SQLAlchemyError
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.models.contato import Contato
from app.schemas.contato import ContatoCreate

router = APIRouter(prefix="/api")

@router.post("/contato", status_code=201)
def criar_contato( dados: Annotated[ContatoCreate , Form()], db: Annotated[Session, Depends(get_db)]):
   
    contato = Contato(**dados.model_dump())
    try:
        db.add(contato)
        db.commit()
    except SQLAlchemyError : 
        db.rollback() 
        logging.exception("Erro ao entrar em contato")
        raise HTTPException(status_code=500, detail="Erro interno ao salvar o contato.")
    
    return {"mensagem": "Contato cadastrado com sucesso!"}