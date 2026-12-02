<?php

namespace App\Exceptions\Compra;

use DomainException;

/** Base das falhas de regra de negócio da compra (mensagens prontas para o usuário). */
abstract class CompraException extends DomainException {}
